import { readStoredTheme, storeTheme } from "@constants/preferences";
import { useRouter } from "next/router";
import useIsomorphicLayoutEffect from "@utilities/useIsomorphicLayoutEffect";
import { createContext, FC, ReactNode, useContext, useState } from "react";

interface Props {
    children: ReactNode;
}

const defaultValue = {
    isDark: false,
    handleChange: () => {},
};

const DarkContext = createContext<{
    isDark: boolean;
    handleChange: () => void;
}>(defaultValue);

export const DarkProvider: FC<Props> = ({ children }) => {
    const [isDark, setIsDark] = useState(false);
    const { locale } = useRouter();
    const dir = locale === "fa" ? "rtl" : "ltr";

    useIsomorphicLayoutEffect(() => {
        const next = readStoredTheme();
        setIsDark(next);
        document.documentElement.classList.toggle("dark", next);
    }, []);

    const handleChange = () => {
        setIsDark((value) => {
            const next = !value;
            storeTheme(next);
            return next;
        });
    };

    return (
        <DarkContext.Provider value={{ isDark, handleChange }}>
            <div
                dir={dir}
                className={isDark ? "dark site-bg min-h-screen" : "site-bg min-h-screen"}
            >
                {children}
            </div>
        </DarkContext.Provider>
    );
};

export const useDark = () => useContext(DarkContext);
