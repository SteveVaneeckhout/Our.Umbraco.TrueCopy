/**
 * Language Alias: es
 * Language Int Name: Spanish
 * Language Local Name: Español
 * Language Culture: es
 *
 * Typed as `Translation<TrueCopyLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { TrueCopyLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const es: Translation<TrueCopyLocalizations> = {
  trueCopy: {
    // Product name, deliberately untranslated.
    actionLabel: "True Copy…",

    // Built around "copia" so the sentence does not depend on the gender of the page's name.
    resultHeadline: (name: string) => (name ? `Copia de ${name} completada` : "Copia completada"),
    close: "Cerrar",

    copyingHeadline: "Copiando…",
    copying: "Copiando las páginas y redirigiendo sus enlaces. En un árbol grande puede tardar un poco.",

    rewriteFailed:
      "Las páginas se copiaron, pero sus enlaces no se pudieron redirigir, así que las copias siguen enlazando a las páginas originales. No se cambió nada en las copias; el registro indica el motivo.",

    pagesCopied: (count: number) => (count === 1 ? "página copiada" : "páginas copiadas"),
    linksRepointed: (count: number) =>
      count === 1 ? "enlace redirigido a las copias" : "enlaces redirigidos a las copias",
    copiedPagesChanged: (count: number) =>
      count === 1 ? "página copiada modificada" : "páginas copiadas modificadas",

    noExternalReferences: "Nada en las copias apunta ya a las páginas originales.",
    externalReferences: (count: number, countText: string) =>
      count === 1
        ? "1 enlace apunta a una página que no formaba parte de la copia. Se deja tal cual —sigue siendo correcto—, pero quizá quieras que las copias enlacen a otro sitio."
        : `${countText} enlaces apuntan a páginas que no formaban parte de la copia. Se dejan tal cual —siguen siendo correctos—, pero quizá quieras que las copias enlacen a otro sitio.`,
    externalReferencesTruncated: (shownText: string) => `Solo se muestran los primeros ${shownText}.`,

    columnPage: "Página",
    columnProperty: "Propiedad",
    columnStillLinksTo: "Sigue enlazando a",
  },
};

export default es satisfies UmbLocalizationDictionary;
