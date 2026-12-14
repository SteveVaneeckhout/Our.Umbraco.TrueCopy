/**
 * Language Alias: nb
 * Language Int Name: Norwegian Bokmål
 * Language Local Name: Norsk bokmål
 * Language Culture: nb
 *
 * Typed as `Translation<TrueCopyLocalizations>`, so leaving a key out of this file is a build
 * error rather than a silent fall back to English.
 */
import type { UmbLocalizationDictionary } from "@umbraco-cms/backoffice/localization-api";
import type { TrueCopyLocalizations } from "./en.js";
import type { Translation } from "./types.js";

const nb: Translation<TrueCopyLocalizations> = {
  trueCopy: {
    // Product name, deliberately untranslated.
    actionLabel: "True Copy…",

    resultHeadline: (name: string) => (name ? `${name} kopiert` : "Kopiert"),
    close: "Lukk",

    copyingHeadline: "Kopierer…",
    copying: "Sidene kopieres, og lenkene deres flyttes over til kopiene. I et stort tre kan dette ta litt tid.",

    rewriteFailed:
      "Sidene ble kopiert, men lenkene deres kunne ikke flyttes over, så kopiene lenker fortsatt til de opprinnelige sidene. Ingenting i kopiene ble endret; loggen forteller hvorfor.",

    pagesCopied: (count: number) => (count === 1 ? "side kopiert" : "sider kopiert"),
    linksRepointed: (count: number) =>
      count === 1 ? "lenke flyttet over til kopiene" : "lenker flyttet over til kopiene",
    copiedPagesChanged: (count: number) =>
      count === 1 ? "kopiert side endret" : "kopierte sider endret",

    noExternalReferences: "Ingenting i kopiene peker lenger til de opprinnelige sidene.",
    externalReferences: (count: number, countText: string) =>
      count === 1
        ? "1 lenke peker til en side som ikke var med i kopien. Den blir ikke endret — den er fortsatt riktig — men kanskje du vil at kopiene skal lenke et annet sted."
        : `${countText} lenker peker til sider som ikke var med i kopien. De blir ikke endret — de er fortsatt riktige — men kanskje du vil at kopiene skal lenke et annet sted.`,
    externalReferencesTruncated: (shownText: string) => `Bare de første ${shownText} vises.`,

    columnPage: "Side",
    columnProperty: "Egenskap",
    columnStillLinksTo: "Lenker fortsatt til",
  },
};

export default nb satisfies UmbLocalizationDictionary;
