import { FC, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { IoClose } from "react-icons/io5";
import ReactModal from "react-modal";

interface Props {
    children: ReactNode;
    isOpen: boolean;
    size?: "base" | "lg" | "sm";
    label?: string;
    className?: string;
    onClose: (event: MouseEvent<Element> | KeyboardEvent<Element>) => void;
}

const Modal: FC<Props> = ({
    children,
    isOpen,
    size = "base",
    label,
    className,
    onClose,
}) => {
    const sizeClass = {
        sm: "max-w-2xl",
        base: "max-w-4xl",
        lg: "max-w-5xl",
    };

    return (
        <ReactModal
            isOpen={isOpen}
            onRequestClose={onClose}
            className={
                "h-full w-full flex items-center justify-center " + className
            }
            shouldCloseOnOverlayClick
            overlayClassName="fixed inset-0 bg-gray-900 bg-opacity-20"
        >
            <div className={`w-full p-4 ${sizeClass[size]}`}>
                <div className="bg-white shadow-md rounded-3xl p-6 relative">
                    {label && (
                        <div className="border-b border-gray-200 font-bold text-lg pb-2 text-gray-700 mb-4">
                            {label}
                        </div>
                    )}
                    <IoClose
                        className="text-2xl hover:text-red-700 transition-all duration-300 absolute left-3 top-3 cursor-pointer"
                        onClick={(e) => onClose(e)}
                    />
                    {children}
                </div>
            </div>
        </ReactModal>
    );
};

export default Modal;
