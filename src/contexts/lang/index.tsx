import { useRouter } from "next/router";
import { createContext, FC, ReactNode, useContext } from "react";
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
    const { locale } = useRouter();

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

