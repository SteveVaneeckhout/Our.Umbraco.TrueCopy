import type { TrueCopyResultModel } from "../api/index.js";
import type { TrueCopyResultModalData } from "./result-modal.token.js";
import { css, customElement, html, nothing, state } from "@umbraco-cms/backoffice/external/lit";
import { UmbModalBaseElement } from "@umbraco-cms/backoffice/modal";
import { UmbTextStyles } from "@umbraco-cms/backoffice/style";
import { UMB_EDIT_DOCUMENT_WORKSPACE_PATH_PATTERN } from "@umbraco-cms/backoffice/document";

/**
 * What the copy did. Shown once, straight after the copy, because that is the moment an editor can act
 * on it - which is also why none of this is persisted.
 *
 * It opens while the copy is still running and shows progress until the result arrives.
 */
@customElement("true-copy-result")
export class TrueCopyResultElement extends UmbModalBaseElement<TrueCopyResultModalData, never> {
  @state()
  private _result?: TrueCopyResultModel;

  #awaited?: Promise<TrueCopyResultModel | undefined>;

  protected override willUpdate(changed: Map<PropertyKey, unknown>) {
    super.willUpdate(changed);

    const pending = this.data?.result;
    if (!pending || pending === this.#awaited) return;
    this.#awaited = pending;

    pending.then((result) => {
      if (pending !== this.#awaited) return;
      // The failure has already been shown as a notification; there is nothing to report here.
      if (!result) {
        this._rejectModal();
        return;
      }
      this._result = result;
    });
  }

  #workspaceHref(unique: string) {
    return UMB_EDIT_DOCUMENT_WORKSPACE_PATH_PATTERN.generateAbsolute({ unique });
  }

  #renderStats(result: TrueCopyResultModel) {
    // The counts sit in their own span so they can be styled as numbers, which is why the localized
    // label carries only the noun and the plural rule, not the figure itself.
    const copied = html`
      <div class="stat">
        <span class="count">${this.localize.number(result.copiedCount)}</span>
        <span class="muted">${this.localize.term("trueCopy_pagesCopied", result.copiedCount)}</span>
      </div>
    `;

    // Nothing was repointed, so the other two figures would only be zeros that look like a success.
    if (result.rewriteFailed) {
      return html`
        <div class="stats">${copied}</div>
        <p class="failed">${this.localize.term("trueCopy_rewriteFailed")}</p>
      `;
    }

    return html`
      <div class="stats">
        ${copied}
        <div class="stat">
          <span class="count">${this.localize.number(result.rewrittenLinkCount)}</span>
          <span class="muted"
            >${this.localize.term("trueCopy_linksRepointed", result.rewrittenLinkCount)}</span
          >
        </div>
        <div class="stat">
          <span class="count">${this.localize.number(result.documentsChangedCount)}</span>
          <span class="muted"
            >${this.localize.term("trueCopy_copiedPagesChanged", result.documentsChangedCount)}</span
          >
        </div>
      </div>
    `;
  }

  #renderExternalReferences(result: TrueCopyResultModel) {
    if (result.rewriteFailed) return nothing;

    if (!result.externalReferenceCount) {
      return html`<p class="muted">${this.localize.term("trueCopy_noExternalReferences")}</p>`;
    }

    return html`
      <p class="muted">
        ${this.localize.term(
          "trueCopy_externalReferences",
          result.externalReferenceCount,
          this.localize.number(result.externalReferenceCount),
        )}
        ${result.externalReferencesTruncated
          ? html`<strong
              >${this.localize.term(
                "trueCopy_externalReferencesTruncated",
                this.localize.number(result.externalReferences.length),
              )}</strong
            >`
          : nothing}
      </p>

      <div class="table-container">
        <uui-scroll-container>
          <uui-table>
            <uui-table-head>
              <uui-table-head-cell>${this.localize.term("trueCopy_columnPage")}</uui-table-head-cell>
              <uui-table-head-cell
                >${this.localize.term("trueCopy_columnProperty")}</uui-table-head-cell
              >
              <uui-table-head-cell
                >${this.localize.term("trueCopy_columnStillLinksTo")}</uui-table-head-cell
              >
            </uui-table-head>
            ${result.externalReferences.map(
              (reference) => html`
                <uui-table-row>
                  <uui-table-cell>
                    <a href=${this.#workspaceHref(reference.documentId)}>
                      ${reference.documentName ?? reference.documentId}
                    </a>
                  </uui-table-cell>
                  <uui-table-cell><span class="path">${reference.propertyAlias}</span></uui-table-cell>
                  <uui-table-cell>
                    <a href=${this.#workspaceHref(reference.targetId)}>
                      ${reference.targetName ?? reference.targetId}
                    </a>
                  </uui-table-cell>
                </uui-table-row>
              `,
            )}
          </uui-table>
        </uui-scroll-container>
      </div>
    `;
  }

  override render() {
    if (!this.data) return nothing;

    const result = this._result;
    if (!result) {
      return html`
        <umb-body-layout headline=${this.localize.term("trueCopy_copyingHeadline")}>
          <uui-box>
            <div class="busy">
              <uui-loader></uui-loader>
              <span class="muted">${this.localize.term("trueCopy_copying")}</span>
            </div>
          </uui-box>
        </umb-body-layout>
      `;
    }

    return html`
      <umb-body-layout headline=${this.localize.term("trueCopy_resultHeadline", result.rootCopyName ?? "")}>
        <uui-box> ${this.#renderStats(result)} ${this.#renderExternalReferences(result)} </uui-box>

        <uui-button
          slot="actions"
          look="primary"
          color="positive"
          label=${this.localize.term("trueCopy_done")}
          @click=${this._submitModal}></uui-button>
      </umb-body-layout>
    `;
  }

  static override styles = [
    UmbTextStyles,
    css`
      .stats {
        display: flex;
        flex-wrap: wrap;
        gap: var(--uui-size-layout-1);
        margin-bottom: var(--uui-size-space-5);
      }
      .stat {
        display: flex;
        flex-direction: column;
        gap: var(--uui-size-space-1);
      }
      .count {
        font-size: var(--uui-type-h4-size);
        font-variant-numeric: tabular-nums;
      }
      .muted {
        color: var(--uui-color-text-alt);
      }
      .busy {
        display: flex;
        align-items: center;
        gap: var(--uui-size-space-4);
      }
      .failed {
        color: var(--uui-color-danger-standalone);
        font-weight: bold;
      }
      .path {
        font-family: var(--uui-font-monospace);
      }
      .table-container {
        display: flex;
        align-items: flex-start;
      }
      .table-container uui-scroll-container {
        flex: 1;
        max-width: 100%;
        overflow-x: auto;
      }
    `,
  ];
}

export default TrueCopyResultElement;

declare global {
  interface HTMLElementTagNameMap {
    "true-copy-result": TrueCopyResultElement;
  }
}
