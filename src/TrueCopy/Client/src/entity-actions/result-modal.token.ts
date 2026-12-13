import type { TrueCopyResultModel } from "../api/index.js";
import { UmbModalToken } from "@umbraco-cms/backoffice/modal";

export interface TrueCopyResultModalData {
  /**
   * The copy, still running when the modal opens. Resolves to `undefined` when the request failed, in
   * which case the failure has already been shown as a notification and the modal closes itself.
   */
  result: Promise<TrueCopyResultModel | undefined>;
}

export const TRUE_COPY_RESULT_MODAL_ALIAS = "TrueCopy.Modal.Result";

export const TRUE_COPY_RESULT_MODAL = new UmbModalToken<TrueCopyResultModalData, never>(
  TRUE_COPY_RESULT_MODAL_ALIAS,
  {
    modal: {
      type: "dialog",
      size: "medium",
    },
  },
);
