/**
 * Language Alias: nl
 * Language Int Name: Dutch
 * Language Local Name: Nederlands
 * Language Culture: nl
 *
 * Typed as `Translation<TrueCopyLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { TrueCopyLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const nl: Translation<TrueCopyLocalizations> = {
  trueCopy: {
    // Product name, deliberately untranslated.
    actionLabel: "True Copy…",

    resultHeadline: (name: string) => (name ? `${name} gekopieerd` : "Gekopieerd"),
    close: "Sluiten",

    copyingHeadline: "Bezig met kopiëren…",
    copying: "De pagina's worden gekopieerd en hun links omgezet. Bij een grote boom kan dat even duren.",

    rewriteFailed:
      "De pagina's zijn gekopieerd, maar hun links konden niet worden omgezet, dus de kopieën verwijzen nog naar de originele pagina's. Er is niets in de kopieën gewijzigd; het logboek vermeldt waarom.",

    pagesCopied: (count: number) => (count === 1 ? "pagina gekopieerd" : "pagina's gekopieerd"),
    linksRepointed: (count: number) =>
      count === 1 ? "link omgezet naar de kopieën" : "links omgezet naar de kopieën",
    copiedPagesChanged: (count: number) =>
      count === 1 ? "gekopieerde pagina gewijzigd" : "gekopieerde pagina's gewijzigd",

    noExternalReferences: "Niets in de kopieën verwijst nog naar de originele pagina's.",
    externalReferences: (count: number, countText: string) =>
      count === 1
        ? "1 link verwijst naar een pagina die geen deel uitmaakte van de kopie. Die blijft ongewijzigd — hij klopt nog steeds — maar misschien wil je dat de kopieën ergens anders naartoe verwijzen."
        : `${countText} links verwijzen naar pagina's die geen deel uitmaakten van de kopie. Die blijven ongewijzigd — ze kloppen nog steeds — maar misschien wil je dat de kopieën ergens anders naartoe verwijzen.`,
    externalReferencesTruncated: (shownText: string) => `Alleen de eerste ${shownText} worden getoond.`,

    columnPage: "Pagina",
    columnProperty: "Eigenschap",
    columnStillLinksTo: "Verwijst nog naar",
  },
};

export default nl satisfies UmbLocalizationDictionary;
