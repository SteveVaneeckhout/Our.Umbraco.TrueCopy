/**
 * Language Alias: pl
 * Language Int Name: Polish
 * Language Local Name: Polski
 * Language Culture: pl
 *
 * Typed as `Translation<TrueCopyLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 *
 * Polish has three plural forms - 1 strona, 2-4 strony (but 12-14 stron), 5 stron - so the count
 * entries go through `plural` rather than a `count === 1` test.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { TrueCopyLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const rules = new Intl.PluralRules("pl");
const plural = (count: number, one: string, few: string, many: string) => {
  switch (rules.select(count)) {
    case "one":
      return one;
    case "few":
      return few;
    default:
      return many;
  }
};

const pl: Translation<TrueCopyLocalizations> = {
  trueCopy: {
    // Product name, deliberately untranslated.
    actionLabel: "True Copy…",

    resultHeadline: (name: string) => (name ? `Skopiowano ${name}` : "Skopiowano"),
    close: "Zamknij",

    copyingHeadline: "Kopiowanie…",
    copying: "Trwa kopiowanie stron i przekierowywanie ich linków. Przy dużym drzewie może to chwilę potrwać.",

    rewriteFailed:
      "Strony zostały skopiowane, ale nie udało się przekierować ich linków, więc kopie nadal prowadzą do oryginalnych stron. W kopiach niczego nie zmieniono; przyczynę podaje dziennik.",

    pagesCopied: (count: number) =>
      plural(count, "skopiowana strona", "skopiowane strony", "skopiowanych stron"),
    linksRepointed: (count: number) =>
      plural(
        count,
        "link przekierowany na kopie",
        "linki przekierowane na kopie",
        "linków przekierowanych na kopie",
      ),
    copiedPagesChanged: (count: number) =>
      plural(
        count,
        "zmieniona skopiowana strona",
        "zmienione skopiowane strony",
        "zmienionych skopiowanych stron",
      ),

    noExternalReferences: "Nic w kopiach nie prowadzi już do oryginalnych stron.",
    externalReferences: (count: number, countText: string) =>
      plural(
        count,
        "1 link prowadzi do strony, która nie była częścią kopii. Pozostaje bez zmian — nadal jest poprawny — ale być może chcesz, żeby kopie prowadziły gdzie indziej.",
        `${countText} linki prowadzą do stron, które nie były częścią kopii. Pozostają bez zmian — nadal są poprawne — ale być może chcesz, żeby kopie prowadziły gdzie indziej.`,
        `${countText} linków prowadzi do stron, które nie były częścią kopii. Pozostają bez zmian — nadal są poprawne — ale być może chcesz, żeby kopie prowadziły gdzie indziej.`,
      ),
    externalReferencesTruncated: (shownText: string) => `Wyświetlono tylko ${shownText} pierwszych pozycji.`,

    columnPage: "Strona",
    columnProperty: "Właściwość",
    columnStillLinksTo: "Nadal prowadzi do",
  },
};

export default pl satisfies UmbLocalizationDictionary;
