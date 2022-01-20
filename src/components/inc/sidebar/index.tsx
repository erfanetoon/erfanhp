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
import { BiDownload } from "react-icons/bi";

const Sidebar = () => {
    const [isOpenDownloadResume, setIsOpenDownloadResume] = useState(false);

    return (
        <aside className="bg-gray-50 p-8 rounded-3xl md:rounded-l-3xl">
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
            <div className="modal">
                <button
                    className="bg-primary hover:bg-primary-dark transition-all duration-300 rounded-xl px-6 py-3 text-white hover:shadow-md flex items-center justify-center w-full"
                    onClick={() => setIsOpenDownloadResume(true)}
                >
                    <BiDownload className="text-2xl ml-2" />
                    دانلود رزومه
                </button>
            </div>

            <Modal
                isOpen={isOpenDownloadResume}
                size="sm"
                label="دانلود رزومه"
                onClose={() => setIsOpenDownloadResume(false)}
            >
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                        <div className="p-4">
                            <button className="bg-white text-secondary-dark border-2 border-secondary-dark w-full py-4 px-8 hover:bg-secondary-dark hover:shadow-md transition-all duration-300 hover:text-white rounded-full">
                                رزومه فارسی
                            </button>
                        </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                        <div className="p-4">
                            <button className="bg-white text-secondary-dark border-2 border-secondary-dark w-full py-4 px-8 hover:bg-secondary-dark hover:shadow-md transition-all duration-300 hover:text-white rounded-full">
                                رزومه انگلیسی
                            </button>
                        </div>
                    </div>
                </div>
            </Modal>
        </aside>
    );
};

export default Sidebar;
