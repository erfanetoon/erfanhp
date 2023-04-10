import { useRouter } from "next/router";
import { createContext, FC, ReactNode, useContext, useState } from "react";

interface Props {
    children: ReactNode;
}

const defaultValue = {
    handleChange: () => {},
};

const DarkContext = createContext<{
    handleChange: () => void;
}>(defaultValue);

export const DarkProvider: FC<Props> = ({ children }) => {
    const [isDark, setIsDark] = useState(false);

    const handleChange = () => {
        setIsDark(!isDark);
    };

    return (
        <DarkContext.Provider value={{ handleChange }}>
            <div className={isDark ? "dark" : "light"}>{children}</div>

            <style>{`
                body, html {
                    background-image: url(${
                        isDark ? "/images/bg-dark.jpg" : "/images/bg-light.jpg"
                    });
                    background-repeat: no-repeat;
                    background-size: cover;
                }
            `}</style>
        </DarkContext.Provider>
    );
};

export const useDark = () => useContext(DarkContext);

