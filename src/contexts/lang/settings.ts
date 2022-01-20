import { Languages } from "@utilities/lang/settings";
import { TPhrases, TPhrasesWords } from "@utilities/lang/types";
import { ILangContext } from "./types";

export const defaultLangContext: ILangContext = {
    locale: "fa",
    locales: Languages,
    direction: "rtl",
    changeLocale: () => null,
    Translate: <T extends keyof TPhrases = "global">(word: TPhrasesWords[T]) =>
        "",
};
