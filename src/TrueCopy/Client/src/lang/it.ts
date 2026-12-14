/**
 * Language Alias: it
 * Language Int Name: Italian
 * Language Local Name: Italiano
 * Language Culture: it
 *
 * Typed as `Translation<TrueCopyLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { TrueCopyLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const it: Translation<TrueCopyLocalizations> = {
  trueCopy: {
    // Product name, deliberately untranslated.
    actionLabel: "True Copy…",

    // Built around "copia" so the sentence does not depend on the gender of the page's name.
    resultHeadline: (name: string) => (name ? `Copia di ${name} completata` : "Copia completata"),
    close: "Chiudi",

    copyingHeadline: "Copia in corso…",
    copying:
      "Copia delle pagine e reindirizzamento dei loro link in corso. Con un albero grande può volerci un po'.",

    rewriteFailed:
      "Le pagine sono state copiate, ma non è stato possibile reindirizzare i loro link, quindi le copie puntano ancora alle pagine originali. Nelle copie non è stato modificato nulla; il log ne indica il motivo.",

    pagesCopied: (count: number) => (count === 1 ? "pagina copiata" : "pagine copiate"),
    linksRepointed: (count: number) =>
      count === 1 ? "link reindirizzato alle copie" : "link reindirizzati alle copie",
    copiedPagesChanged: (count: number) =>
      count === 1 ? "pagina copiata modificata" : "pagine copiate modificate",

    noExternalReferences: "Nelle copie nulla punta più alle pagine originali.",
    externalReferences: (count: number, countText: string) =>
      count === 1
        ? "1 link punta a una pagina che non faceva parte della copia. Viene lasciato così com'è — è ancora corretto — ma potresti voler far puntare le copie altrove."
        : `${countText} link puntano a pagine che non facevano parte della copia. Vengono lasciati così come sono — sono ancora corretti — ma potresti voler far puntare le copie altrove.`,
    externalReferencesTruncated: (shownText: string) => `Vengono mostrati solo i primi ${shownText}.`,

    columnPage: "Pagina",
    columnProperty: "Proprietà",
    columnStillLinksTo: "Punta ancora a",
  },
};

export default it satisfies UmbLocalizationDictionary;
