/**
 * Language Alias: de
 * Language Int Name: German
 * Language Local Name: Deutsch
 * Language Culture: de
 *
 * Typed as `Translation<TrueCopyLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { TrueCopyLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const de: Translation<TrueCopyLocalizations> = {
  trueCopy: {
    // Product name, deliberately untranslated.
    actionLabel: "True Copy…",

    resultHeadline: (name: string) => (name ? `${name} kopiert` : "Kopiert"),
    close: "Schließen",

    copyingHeadline: "Wird kopiert…",
    copying:
      "Die Seiten werden kopiert und ihre Links auf die Kopien umgestellt. Bei einem großen Baum kann das etwas dauern.",

    rewriteFailed:
      "Die Seiten wurden kopiert, aber ihre Links konnten nicht umgestellt werden, daher verweisen die Kopien weiterhin auf die ursprünglichen Seiten. An den Kopien wurde nichts geändert; den Grund finden Sie im Protokoll.",

    pagesCopied: (count: number) => (count === 1 ? "Seite kopiert" : "Seiten kopiert"),
    linksRepointed: (count: number) =>
      count === 1 ? "Link auf die Kopien umgestellt" : "Links auf die Kopien umgestellt",
    copiedPagesChanged: (count: number) =>
      count === 1 ? "kopierte Seite geändert" : "kopierte Seiten geändert",

    noExternalReferences: "Nichts in den Kopien verweist noch auf die ursprünglichen Seiten.",
    externalReferences: (count: number, countText: string) =>
      count === 1
        ? "1 Link verweist auf eine Seite, die nicht Teil der Kopie war. Er bleibt unverändert – er ist weiterhin korrekt –, aber vielleicht sollen die Kopien woandershin verlinken."
        : `${countText} Links verweisen auf Seiten, die nicht Teil der Kopie waren. Sie bleiben unverändert – sie sind weiterhin korrekt –, aber vielleicht sollen die Kopien woandershin verlinken.`,
    externalReferencesTruncated: (shownText: string) => `Nur die ersten ${shownText} werden angezeigt.`,

    columnPage: "Seite",
    columnProperty: "Eigenschaft",
    columnStillLinksTo: "Verweist noch auf",
  },
};

export default de satisfies UmbLocalizationDictionary;
