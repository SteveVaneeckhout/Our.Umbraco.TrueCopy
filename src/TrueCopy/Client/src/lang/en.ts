/**
 * Language Alias: en
 * Language Int Name: English
 * Language Local Name: English
 * Language Culture: en
 *
 * The source of truth for every user-facing string in this package, and the per-key fallback for
 * every other language: culture `en` is Umbraco's `UMB_DEFAULT_LOCALIZATION_CULTURE`, so the
 * registry loads it whatever the backoffice is set to. Never translate this file - copy it.
 *
 * The `trueCopy` area prefix keeps these keys out of the way of core's, which share one flat
 * `area_key` namespace with ours.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";

const en = {
  trueCopy: {
    // Entity action, as it reads in the document's context menu.
    actionLabel: "True Copy…",

    resultHeadline: (name: string) => (name ? `Copied ${name}` : "Copied"),
    close: "Close",

    // Shown while the copy runs, which on a large tree takes long enough to look like nothing happened.
    copyingHeadline: "Copying…",
    copying: "Copying the pages and repointing their links. On a large tree this can take a little while.",

    rewriteFailed:
      "The pages were copied, but their links could not be repointed, so the copies still link to the original pages. Nothing in the copies was changed; the log says why.",

    // The number itself is rendered beside these, so the label carries only the noun.
    pagesCopied: (count: number) => (count === 1 ? "page copied" : "pages copied"),
    linksRepointed: (count: number) =>
      count === 1 ? "link repointed at the copies" : "links repointed at the copies",
    copiedPagesChanged: (count: number) =>
      count === 1 ? "copied page changed" : "copied pages changed",

    noExternalReferences: "Nothing in the copies still points at the original pages.",
    // `count` picks the plural; `countText` is the same number already formatted for the user's
    // language, which is what goes in the sentence.
    externalReferences: (count: number, countText: string) =>
      count === 1
        ? "1 link points at a page that was not part of the copy. It is left as it is — it is still correct — but you may want the copies to link somewhere else."
        : `${countText} links point at pages that were not part of the copy. Those are left as they are — they are still correct — but you may want the copies to link somewhere else.`,
    externalReferencesTruncated: (shownText: string) => `Only the first ${shownText} are listed.`,

    columnPage: "Page",
    columnProperty: "Property",
    columnStillLinksTo: "Still links to",
  },
} as const;

export default en satisfies UmbLocalizationDictionary;

/** The shape every other language file must match. See `types.ts`. */
export type TrueCopyLocalizations = typeof en;
