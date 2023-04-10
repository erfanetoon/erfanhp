import React, { FC, ReactNode } from "react";
import { LangProvider } from "./lang";
import { DarkProvider } from "./dark";
import { ColorProvider } from "./color";

interface Props {
    children: ReactNode;
}

const Provider: FC<Props> = ({ children }) => {
    return (
        <LangProvider>
            <DarkProvider>
                <ColorProvider>{children}</ColorProvider>
            </DarkProvider>
        </LangProvider>
    );
};

export default Provider;

