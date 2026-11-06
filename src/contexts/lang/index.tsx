import { readStoredLocale, storeLocale } from "@constants/preferences";
import { useRouter } from "next/router";
import useIsomorphicLayoutEffect from "@utilities/useIsomorphicLayoutEffect";
import { createContext, FC, ReactNode, useContext, useRef } from "react";
import EnDefinitions from "./definitions/en";
import FaDefinitions from "./definitions/fa";
import type { ILangContext } from "./types";

interface Props {
    children: ReactNode;
}

const defaultValue: ILangContext = {
    phrases: FaDefinitions,
};

const LangContext = createContext<ILangContext>(defaultValue);

export const LangProvider: FC<Props> = ({ children }) => {
    const router = useRouter();
    const { locale } = router;
    const restored = useRef(false);

    useIsomorphicLayoutEffect(() => {
        const nextLocale = locale === "fa" ? "fa" : "en";
        document.documentElement.lang = nextLocale;
        document.documentElement.dir = nextLocale === "fa" ? "rtl" : "ltr";

        if (restored.current) {
            storeLocale(nextLocale);
            return;
        }

        restored.current = true;
        const stored = readStoredLocale();
        if (stored && stored !== nextLocale) {
            router.replace(router.asPath, router.asPath, { locale: stored });
            return;
        }

        storeLocale(nextLocale);
    }, [locale, router]);

    return (
        <LangContext.Provider
            value={{
                phrases: {
                    ...(locale === "en" ? EnDefinitions : FaDefinitions),
                },
            }}
        >
            {children}
        </LangContext.Provider>
    );
};

export const useLang = () => useContext(LangContext);

