import { TLangs, TPhrases, TPhrasesWords } from "@utilities/lang/types";

export interface ILangContext {
    locale: TLangs;
    locales: Array<TLangs>;
    direction: "rtl" | "ltr";
    changeLocale: Function;
    Translate: <T extends keyof TPhrases = "global">(
        word: TPhrasesWords[T]
    ) => string;
}
