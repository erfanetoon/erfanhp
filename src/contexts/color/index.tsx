import { createContext, FC, ReactNode, useContext, useState } from "react";
import { IColorContext } from "./types";
import { ColorsPalette } from "./settings";

interface Props {
    children: ReactNode;
}

const defaultValue: IColorContext = {
    color: "red",
    palette: ColorsPalette["red"],
    handleChange: () => {},
};

const ColorContext = createContext<IColorContext>(defaultValue);

export const ColorProvider: FC<Props> = ({ children }) => {
    const [color, setColor] = useState<TColors>("red");

    const handleChange = (color: TColors) => {
        setColor(color);
    };

    return (
        <ColorContext.Provider
            value={{ color, palette: ColorsPalette[color], handleChange }}
        >
            {children}
        </ColorContext.Provider>
    );
};

export const useColor = () => useContext(ColorContext);

