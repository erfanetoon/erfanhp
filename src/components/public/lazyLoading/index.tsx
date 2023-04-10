import { FC } from "react";
import { VscLoading } from "react-icons/vsc";
import { twMerge } from "tailwind-merge";

interface Props {
    classNames?: {
        root?: string;
        target?: string;
    };
}

const LazyLoading: FC<Props> = ({ classNames }) => {
    return (
        <div
            className={twMerge(
                "flex flex-col items-center justify-center py-8",
                classNames?.root
            )}
        >
            <VscLoading
                className={twMerge(
                    "text-6xl text-red-500 animate-spin",
                    classNames?.target
                )}
            />
        </div>
    );
};

export default LazyLoading;

