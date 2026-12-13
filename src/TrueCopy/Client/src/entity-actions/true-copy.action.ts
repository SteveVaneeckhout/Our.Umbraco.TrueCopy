import { postCopy } from "../api/index.js";
import { TRUE_COPY_RESULT_MODAL } from "./result-modal.token.js";
import { umbOpenModal } from "@umbraco-cms/backoffice/modal";
import { tryExecute } from "@umbraco-cms/backoffice/resources";
import { UMB_ACTION_EVENT_CONTEXT } from "@umbraco-cms/backoffice/action";
import {
  UmbEntityActionBase,
  UmbRequestReloadChildrenOfEntityEvent,
} from "@umbraco-cms/backoffice/entity-action";
import {
  UMB_DOCUMENT_ENTITY_TYPE,
  UMB_DOCUMENT_ROOT_ENTITY_TYPE,
  UMB_DUPLICATE_DOCUMENT_MODAL,
  UmbDocumentItemRepository,
  UmbDocumentTreeRepository,
} from "@umbraco-cms/backoffice/document";
import {
  UmbDocumentTypeDetailRepository,
  UmbDocumentTypeStructureRepository,
} from "@umbraco-cms/backoffice/document-type";
import { linkEntityExpansionEntries } from "@umbraco-cms/backoffice/utils";
import type { UmbDocumentTreeItemModel } from "@umbraco-cms/backoffice/document";
import type { TrueCopyResultModel } from "../api/index.js";

/**
 * Copies still running, by source document. Opening True Copy on a page that is already being copied
 * shows that copy's progress instead of starting a second one.
 */
const running = new Map<string, Promise<TrueCopyResultModel | undefined>>();

/**
 * "True Copy…" in a document's tree menu.
 *
 * The destination picker is core's own duplicate modal (`UMB_DUPLICATE_DOCUMENT_MODAL`), so this action
 * looks and behaves exactly like the built-in Copy right up to the point where it repoints the links.
 * It also means the allowed-parent filtering and tree pre-expansion below are the same code paths core
 * uses, rather than a second implementation that could disagree with it.
 *
 * Note this modal needs no `UmbModalRouteRegistrationController`: it renders `umb-tree`, not
 * `umb-collection`, so nothing inside it fires the `navigationsuccess` that makes the modal manager
 * force-close router-less modals.
 */
export class TrueCopyEntityAction extends UmbEntityActionBase<never> {
  override async execute() {
    const unique = this.args.unique;
    if (!unique) throw new Error("Unique is not available");
    if (!this.args.entityType) throw new Error("Entity Type is not available");

    const inProgress = running.get(unique);
    if (inProgress) {
      await this.#showResult(inProgress);
      return;
    }

    const [selectableFilter, ancestors] = await Promise.all([
      this.#getSelectableFilter(unique),
      this.#requestAncestors(unique),
    ]);

    const value = await umbOpenModal(this, UMB_DUPLICATE_DOCUMENT_MODAL, {
      data: {
        unique,
        entityType: this.args.entityType,
        selectableFilter,
        treeExpansion: ancestors.length ? linkEntityExpansionEntries(ancestors) : undefined,
      },
    }).catch(() => undefined);

    // Cancelled.
    if (!value) return;

    const destinationUnique = value.destination.unique;
    if (destinationUnique === undefined) throw new Error("Destination Unique is not available");

    const copying = this.#copy(unique, destinationUnique, value.includeDescendants, value.relateToOriginal);
    running.set(unique, copying);

    // The result modal opens straight away and shows progress until the copy is done, so a large tree
    // is never a silent pause that an editor fills by running the copy again.
    const shown = this.#showResult(copying);

    await copying;
    running.delete(unique);

    // Reload after a failure too. A request that fails after the copy was saved has still made the
    // copy, and a tree that does not show it invites a second one.
    await this.#reloadMenu(destinationUnique);
    await shown;
  }

  async #copy(
    sourceId: string,
    targetParentId: string | null,
    includeDescendants: boolean,
    relateToOriginal: boolean,
  ): Promise<TrueCopyResultModel | undefined> {
    try {
      const { data } = await tryExecute(
        this,
        postCopy({ body: { sourceId, targetParentId, includeDescendants, relateToOriginal } }),
        { disableNotifications: false },
      );
      // Without data, tryExecute has already shown the failure as a notification.
      return data;
    } catch {
      return undefined;
    }
  }

  #showResult(result: Promise<TrueCopyResultModel | undefined>) {
    return umbOpenModal(this, TRUE_COPY_RESULT_MODAL, { data: { result } }).catch(() => undefined);
  }

  /**
   * Only offer parents the source's document type is actually allowed under. When that cannot be worked
   * out, every parent is offered and the server, which checks the same rule, refuses a wrong one with
   * a message - better than a menu item that silently does nothing.
   */
  async #getSelectableFilter(documentUnique: string) {
    try {
      return await this.#requestSelectableFilter(documentUnique);
    } catch {
      return undefined;
    }
  }

  async #requestSelectableFilter(documentUnique: string) {
    const itemRepository = new UmbDocumentItemRepository(this);
    const { data } = await itemRepository.requestItems([documentUnique]);
    const item = data?.[0];
    if (!item) return undefined;

    const documentTypeUnique = item.documentType.unique;
    const structureRepository = new UmbDocumentTypeStructureRepository(this);
    const typeDetailRepository = new UmbDocumentTypeDetailRepository(this);

    const [{ data: allowedParents }, { data: documentType }] = await Promise.all([
      structureRepository.requestAllowedParentsOf(documentTypeUnique),
      typeDetailRepository.requestByUnique(documentTypeUnique),
    ]);

    const isAllowedAtRoot = documentType?.allowedAtRoot ?? false;

    if (!allowedParents) return undefined;

    return (treeItem: UmbDocumentTreeItemModel) => {
      if (treeItem.unique === null) return isAllowedAtRoot;
      return allowedParents.some((parent) => parent.unique === treeItem.documentType?.unique);
    };
  }

  /** Pre-expand the destination tree down to the source, so the picker opens somewhere useful. */
  async #requestAncestors(unique: string) {
    try {
      const treeRepository = new UmbDocumentTreeRepository(this);
      const { data } = await treeRepository.requestTreeItemAncestors({
        treeItem: { unique, entityType: this.args.entityType },
      });
      // The API includes the node itself; only its parents want expanding.
      return data?.filter((item) => item.unique !== unique) ?? [];
    } catch {
      // Pre-expansion is a convenience. If it fails the picker still opens.
      return [];
    }
  }

  async #reloadMenu(destinationUnique: string | null) {
    const actionEventContext = await this.getContext(UMB_ACTION_EVENT_CONTEXT);
    if (!actionEventContext) return;

    actionEventContext.dispatchEvent(
      new UmbRequestReloadChildrenOfEntityEvent({
        unique: destinationUnique,
        entityType: destinationUnique === null ? UMB_DOCUMENT_ROOT_ENTITY_TYPE : UMB_DOCUMENT_ENTITY_TYPE,
      }),
    );
  }
}

export { TrueCopyEntityAction as api };
