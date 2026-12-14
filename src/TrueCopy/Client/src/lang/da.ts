/**
 * Language Alias: da
 * Language Int Name: Danish
 * Language Local Name: Dansk
 * Language Culture: da
 *
 * Typed as `Translation<TrueCopyLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { TrueCopyLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const da: Translation<TrueCopyLocalizations> = {
  trueCopy: {
    // Product name, deliberately untranslated.
    actionLabel: "True Copy…",

    resultHeadline: (name: string) => (name ? `${name} kopieret` : "Kopieret"),
    close: "Luk",

    copyingHeadline: "Kopierer…",
    copying: "Siderne kopieres, og deres links flyttes over til kopierne. I et stort træ kan det tage lidt tid.",

    rewriteFailed:
      "Siderne blev kopieret, men deres links kunne ikke flyttes over, så kopierne linker stadig til de oprindelige sider. Intet i kopierne blev ændret; loggen fortæller hvorfor.",

    pagesCopied: (count: number) => (count === 1 ? "side kopieret" : "sider kopieret"),
    linksRepointed: (count: number) =>
      count === 1 ? "link flyttet over til kopierne" : "links flyttet over til kopierne",
    copiedPagesChanged: (count: number) =>
      count === 1 ? "kopieret side ændret" : "kopierede sider ændret",

    noExternalReferences: "Intet i kopierne peger længere på de oprindelige sider.",
    externalReferences: (count: number, countText: string) =>
      count === 1
        ? "1 link peger på en side, der ikke var en del af kopien. Det bliver ikke ændret — det er stadig korrekt — men måske vil du have kopierne til at linke et andet sted hen."
        : `${countText} links peger på sider, der ikke var en del af kopien. De bliver ikke ændret — de er stadig korrekte — men måske vil du have kopierne til at linke et andet sted hen.`,
    externalReferencesTruncated: (shownText: string) => `Kun de første ${shownText} vises.`,

    columnPage: "Side",
    columnProperty: "Egenskab",
    columnStillLinksTo: "Linker stadig til",
  },
};

export default da satisfies UmbLocalizationDictionary;
