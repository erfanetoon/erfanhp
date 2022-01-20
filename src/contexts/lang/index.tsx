import { createContext, FC, useContext, useEffect, useState } from "react";
import { TLangs, TPhrases, TPhrasesWords } from "@utilities/lang/types";
import { defaultLangContext } from "./settings";
import { ILangContext } from "./types";
import { getItem, setItem } from "@utilities/helper/localStorage";
import { useRouter } from "next/dist/client/router";
import Translate from "@utilities/lang";
import LeftToRightLayout from "@layouts/languages/ltr";
import RightToLeftLayout from "@layouts/languages/rtl";

interface Props {
    defaultLocale: TLangs;
}

export const LangContext = createContext<ILangContext>(defaultLangContext);

export const LangProvider: FC<Props> = (props) => {
    const [locale, setLocale] = useState<TLangs>(props.defaultLocale);
    const [locales] = useState<Array<TLangs>>(defaultLangContext.locales);
    const router = useRouter();

    useEffect(() => {
        const lang = getItem("lang");

        if (lang && lang !== locale) {
            router.push("/", "/", { locale: lang });
        }
    }, []);

    useEffect(() => {
        setLocale(props.defaultLocale);
    }, [props.defaultLocale]);

    const handleChangeLocale = (lang: TLangs) => {
        setLocale(lang);
        setItem("lang", lang);
        router.push("/", "/", { locale: lang });
    };

    const handleTranslate = <T extends keyof TPhrases = "global">(
        word: TPhrasesWords[T]
    ) => Translate(word, locale);

    return (
        <LangContext.Provider
            value={{
                locale,
                locales,
                direction: locale === "en" ? "ltr" : "rtl",
                changeLocale: handleChangeLocale,
                Translate: handleTranslate,
            }}
        >
            {locale === "en" && (
                <LeftToRightLayout>{props.children}</LeftToRightLayout>
            )}
            {locale === "fa" && (
                <RightToLeftLayout>{props.children}</RightToLeftLayout>
            )}
        </LangContext.Provider>
    );
};

export const useLang = () => useContext(LangContext);
