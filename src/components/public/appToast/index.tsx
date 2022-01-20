import { toast, ToastOptions } from "react-toastify";
import { BiError } from "react-icons/bi";
import { AiOutlineCheckCircle, AiOutlineInfoCircle } from "react-icons/ai";

const appToast = {
    success(msg: string, options: ToastOptions = {}) {
        return toast.success(msg, {
            ...options,
            className: "bg-green-500 text-white",
            progressClassName: "text-white",
            bodyClassName: "text-white",
            icon: <AiOutlineCheckCircle className="text-4xl text-white" />,
        });
    },
    error(msg: string, options: ToastOptions = {}) {
        return toast.error(msg, {
            ...options,
            className: "bg-red-500 text-white",
            progressClassName: "text-white",
            bodyClassName: "text-white",
            icon: <BiError className="text-4xl text-white" />,
        });
    },
    warn(msg: string, options: ToastOptions = {}) {
        return toast.warn(msg, {
            ...options,
            className: "bg-yellow-500 text-white",
            progressClassName: "text-white",
            bodyClassName: "text-white",
            icon: <BiError className="text-4xl text-white" />,
        });
    },
    info(msg: string, options: ToastOptions = {}) {
        return toast.info(msg, {
            ...options,
            className: "bg-blue-500 text-white",
            progressClassName: "text-white",
            bodyClassName: "text-white",
            icon: <AiOutlineInfoCircle className="text-4xl text-white" />,
        });
    },
};

export default appToast;
