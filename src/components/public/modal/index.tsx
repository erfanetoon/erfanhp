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
    label = "",
    className = "",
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
            ariaHideApp={false}
            overlayClassName="fixed inset-0 bg-gray-900 bg-opacity-20 overflow-auto scroll-1 min-h-screen"
            overlayElement={(props, contentElement) => (
                <div {...props} onClick={onClose}>
                    {contentElement}
                </div>
            )}
            className={
                "w-full flex items-center justify-center h-max min-h-full " +
                className
            }
        >
            <div
                className={`w-full p-4 ${sizeClass[size]} modal h-max`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal__wrapper">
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
                        <section className="modal__content">{children}</section>
                    </div>
                </div>
            </div>
        </ReactModal>
    );
};

export default Modal;
