/**
 * Language Alias: fr
 * Language Int Name: French
 * Language Local Name: Français
 * Language Culture: fr
 *
 * Typed as `Translation<TrueCopyLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 *
 * French takes the singular for 0 as well as 1, hence `count <= 1` on the labels a zero can reach.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { TrueCopyLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const fr: Translation<TrueCopyLocalizations> = {
  trueCopy: {
    // Product name, deliberately untranslated.
    actionLabel: "True Copy…",

    // Built around "copie" so the sentence does not depend on the gender of the page's name.
    resultHeadline: (name: string) => (name ? `Copie de ${name} terminée` : "Copie terminée"),
    close: "Fermer",

    copyingHeadline: "Copie en cours…",
    copying:
      "Copie des pages et redirection de leurs liens. Sur une grande arborescence, cela peut prendre un peu de temps.",

    rewriteFailed:
      "Les pages ont été copiées, mais leurs liens n'ont pas pu être redirigés : les copies pointent donc toujours vers les pages d'origine. Rien n'a été modifié dans les copies ; le journal en indique la raison.",

    pagesCopied: (count: number) => (count <= 1 ? "page copiée" : "pages copiées"),
    linksRepointed: (count: number) =>
      count <= 1 ? "lien redirigé vers les copies" : "liens redirigés vers les copies",
    copiedPagesChanged: (count: number) =>
      count <= 1 ? "page copiée modifiée" : "pages copiées modifiées",

    noExternalReferences: "Plus rien dans les copies ne pointe vers les pages d'origine.",
    externalReferences: (count: number, countText: string) =>
      count === 1
        ? "1 lien pointe vers une page qui ne faisait pas partie de la copie. Il est laissé tel quel — il reste correct — mais vous voudrez peut-être que les copies pointent ailleurs."
        : `${countText} liens pointent vers des pages qui ne faisaient pas partie de la copie. Ils sont laissés tels quels — ils restent corrects — mais vous voudrez peut-être que les copies pointent ailleurs.`,
    externalReferencesTruncated: (shownText: string) => `Seuls les ${shownText} premiers sont affichés.`,

    columnPage: "Page",
    columnProperty: "Propriété",
    columnStillLinksTo: "Pointe toujours vers",
  },
};

export default fr satisfies UmbLocalizationDictionary;
