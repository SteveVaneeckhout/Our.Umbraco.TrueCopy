/**
 * Language Alias: sv
 * Language Int Name: Swedish
 * Language Local Name: Svenska
 * Language Culture: sv
 *
 * Typed as `Translation<TrueCopyLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { TrueCopyLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const sv: Translation<TrueCopyLocalizations> = {
  trueCopy: {
    // Product name, deliberately untranslated.
    actionLabel: "True Copy…",

    resultHeadline: (name: string) => (name ? `${name} kopierad` : "Kopierad"),
    close: "Stäng",

    copyingHeadline: "Kopierar…",
    copying: "Sidorna kopieras och deras länkar flyttas över till kopiorna. I ett stort träd kan det ta en liten stund.",

    rewriteFailed:
      "Sidorna kopierades, men deras länkar kunde inte flyttas över, så kopiorna länkar fortfarande till de ursprungliga sidorna. Ingenting i kopiorna ändrades; loggen visar varför.",

    pagesCopied: (count: number) => (count === 1 ? "sida kopierad" : "sidor kopierade"),
    linksRepointed: (count: number) =>
      count === 1 ? "länk flyttad till kopiorna" : "länkar flyttade till kopiorna",
    copiedPagesChanged: (count: number) =>
      count === 1 ? "kopierad sida ändrad" : "kopierade sidor ändrade",

    noExternalReferences: "Ingenting i kopiorna pekar längre på de ursprungliga sidorna.",
    externalReferences: (count: number, countText: string) =>
      count === 1
        ? "1 länk pekar på en sida som inte ingick i kopian. Den lämnas som den är – den är fortfarande korrekt – men du kanske vill att kopiorna länkar någon annanstans."
        : `${countText} länkar pekar på sidor som inte ingick i kopian. De lämnas som de är – de är fortfarande korrekta – men du kanske vill att kopiorna länkar någon annanstans.`,
    externalReferencesTruncated: (shownText: string) => `Endast de första ${shownText} visas.`,

    columnPage: "Sida",
    columnProperty: "Egenskap",
    columnStillLinksTo: "Länkar fortfarande till",
  },
};

export default sv satisfies UmbLocalizationDictionary;
