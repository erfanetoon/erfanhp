import { FC, ReactNode } from "react";
import { TLangs } from "../utilities/lang/types";
import { LangProvider } from "./lang";

interface Props {
    defaultLocale: TLangs;
    children: ReactNode;
}

const ContextsProvider: FC<Props> = ({ defaultLocale, children }) => {
    return (
        <LangProvider defaultLocale={defaultLocale}>{children}</LangProvider>
    );
};

export default ContextsProvider;
