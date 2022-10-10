import React, { useState } from "react";
import Modal from "@components/public/modal";
import { BiDownload } from "react-icons/bi";
import { useLang } from "@contexts/lang";
import Socials from "./socials";
import Informations from "./informations";

const Sidebar = () => {
    const { Translate } = useLang();
    const [isOpenDownloadResume, setIsOpenDownloadResume] = useState(false);

    return (
        <aside className="bg-gray-50 p-8 rounded-3xl md:rounded-l-3xl">
            <div className="px-8">
                <img
                    src="/images/erfan-hosseinpoor.jpg"
                    alt={Translate("fullName")}
                    className="rounded-3xl block mb-4 w-64 md:w-auto mx-auto"
                />
            </div>

            <h1 className="text-gray-600 font-bold text-center text-2xl mb-3">
                {Translate("fullName")}
            </h1>

            <div className="bg-gray-200 rounded-full text-sm text-center px-4 py-2 text-gray-600 mb-6">
                {Translate("jobTitle")}
            </div>

            <Socials />

            <Informations />

            <div className="modal">
                <button
                    className="bg-primary hover:bg-primary-dark transition-all duration-300 rounded-full px-4 py-4 mx-auto text-white hover:shadow-md flex items-center justify-center w-full"
                    onClick={() => setIsOpenDownloadResume(true)}
                >
                    <BiDownload className="text-2xl ml-2" />
                    {Translate("downloadResume")}
                </button>
            </div>

            <Modal
                isOpen={isOpenDownloadResume}
                size="sm"
                label={Translate("downloadResume")}
                onClose={() => setIsOpenDownloadResume(false)}
            >
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                        <div className="p-4">
                            <button className="bg-white text-secondary-dark border-2 border-secondary-dark w-full py-4 px-8 hover:bg-secondary-dark hover:shadow-md transition-all duration-300 hover:text-white rounded-full">
                                {Translate("englishResume")}
                            </button>
                        </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                        <div className="p-4">
                            <button className="bg-white text-secondary-dark border-2 border-secondary-dark w-full py-4 px-8 hover:bg-secondary-dark hover:shadow-md transition-all duration-300 hover:text-white rounded-full">
                                {Translate("persianResume")}
                            </button>
                        </div>
                    </div>
                </div>
            </Modal>
        </aside>
    );
};

export default Sidebar;
