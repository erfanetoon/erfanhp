import { FC } from "react";
import { VscLoading } from "react-icons/vsc";

interface Props {
    loading: boolean;
}

const Backdrop: FC<Props> = ({ loading }) => {
    return (
        <div
            className={
                loading
                    ? "fixed w-screen h-screen bg-white z-50 transition-all duration-300"
                    : "hidden transition-all duration-300"
            }
        >
            <div className="flex flex-col h-full items-center justify-center">
                <VscLoading className="text-7xl text-primary-500 animate-spin" />
            </div>
        </div>
    );
};

export default Backdrop;

