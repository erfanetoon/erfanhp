import EnGlobal from "./definitions/en/global";
import FaGlobal from "./definitions/fa/global";
import { TPhrases, TLangs, TWords, TPhrasesWords } from "./types";

const phrases: Record<TLangs, Record<TWords, string>> = {
    en: { ...EnGlobal },
    fa: { ...FaGlobal },
};

const Translate = <T extends keyof TPhrases = "global">(
    word: TPhrasesWords[T],
    locale: TLangs
): any => phrases[locale][word];

export default Translate;
