import React, { useState } from "react";
import {
    BsCalendar,
    BsGithub,
    BsLinkedin,
    BsPhone,
    BsStackOverflow,
    BsTelegram,
} from "react-icons/bs";
import { IoMailOutline } from "react-icons/io5";
import { GoLocation } from "react-icons/go";
import Modal from "@components/public/modal";

const Sidebar = () => {
    const [isOpenDownloadResume, setIsOpenDownloadResume] = useState(false);

    return (
        <div className="bg-gray-50 p-8 rounded-l-3xl">
            <img
                src="/images/erfan-hosseinpoor.jpg"
                alt="عرفان حسین پور"
                className="rounded-3xl block mb-4"
            />
            <h1 className="text-gray-600 font-bold text-center text-2xl mb-3">
                عرفان حسین پور
            </h1>
            <div className="bg-gray-200 rounded-full text-sm text-center px-4 py-2 text-gray-600 mb-6">
                طراح و توسعه دهنده وب
            </div>
            <div className="flex items-center justify-center mb-6">
                <div className="mx-2">
                    <a
                        href=""
                        className="text-gray-500 hover:text-blue-800 transition-all duration-300"
                    >
                        <BsLinkedin className="text-2xl" />
                    </a>
                </div>
                <div className="mx-2">
                    <a
                        href=""
                        className="text-gray-500 hover:text-gray-700 transition-all duration-300"
                    >
                        <BsGithub className="text-2xl" />
                    </a>
                </div>
                <div className="mx-2">
                    <a
                        href=""
                        className="text-gray-500 hover:text-yellow-500 transition-all duration-300"
                    >
                        <BsStackOverflow className="text-2xl" />
                    </a>
                </div>
                <div className="mx-2">
                    <a
                        href=""
                        className="text-gray-500 hover:text-blue-400 transition-all duration-300"
                    >
                        <BsTelegram className="text-2xl" />
                    </a>
                </div>
            </div>
            <ul className="mb-6">
                <li className="flex items-center mb-3">
                    <BsCalendar className="text-xl ml-2 text-gray-400" />
                    <span className="font-numeric text-gray-700">
                        20 مهر 1377
                    </span>
                </li>
                <li className="flex items-center mb-3">
                    <GoLocation className="text-xl ml-2 text-gray-400" />
                    <span className="font-numeric text-gray-700">تهران</span>
                </li>
                <li className="flex items-center mb-3">
                    <a
                        href="mailto:erfanhoseinpor@gmail.com"
                        className="flex items-center group w-full"
                    >
                        <IoMailOutline className="text-2xl ml-2 text-gray-400 min-w-max-content" />
                        <span className="font-numeric text-gray-700 group-hover:text-primary-dark transition-all duration-300 text-ellipsis	whitespace-nowrap overflow-hidden">
                            erfanhoseinpor@gmail.com
                        </span>
                    </a>
                </li>
                <li>
                    <a
                        href="tel:09393717368"
                        className="flex items-center group"
                    >
                        <BsPhone className="text-xl ml-2 text-gray-400" />
                        <span className="font-numeric text-gray-700 group-hover:text-primary-dark transition-all duration-300">
                            09393717368
                        </span>
                    </a>
                </li>
            </ul>
            <div>
                <button
                    className="bg-primary hover:bg-primary-dark transition-all duration-300 w-full rounded-xl px-6 py-2 text-white hover:shadow-md"
                    onClick={() => setIsOpenDownloadResume(true)}
                >
                    دانلود رزومه
                </button>
            </div>

            <Modal
                isOpen={isOpenDownloadResume}
                size="sm"
                label="دانلود رزومه به زبان"
                onClose={() => setIsOpenDownloadResume(false)}
            >
                confifrmation modal
            </Modal>
        </div>
    );
};

export default Sidebar;
