import { SocialNetworks } from "@constants/global";
import { useLang } from "@contexts/lang";
import React from "react";
import { BsCalendar, BsPhone } from "react-icons/bs";
import { GoLocation } from "react-icons/go";
import { IoMailOutline } from "react-icons/io5";

const Informations = () => {
    const { Translate } = useLang();

    return (
        <ul className="mb-6">
            <li className="flex items-center mb-3">
                <BsCalendar className="text-xl ml-2 text-gray-400" />
                <span className="font-numeric text-gray-700">
                    {Translate("birthday")}
                </span>
            </li>
            <li className="flex items-center mb-3">
                <GoLocation className="text-xl ml-2 text-gray-400" />
                <span className="font-numeric text-gray-700">
                    {Translate("location")}
                </span>
            </li>
            <li className="flex items-center mb-3">
                <a
                    href={`mailto:${SocialNetworks.email}`}
                    className="flex items-center group w-full"
                >
                    <IoMailOutline className="text-2xl ml-2 text-gray-400 min-w-max-content" />
                    <span className="font-numeric text-gray-700 group-hover:text-primary-dark transition-all duration-300 text-ellipsis	whitespace-nowrap overflow-hidden">
                        {SocialNetworks.email}
                    </span>
                </a>
            </li>
            <li>
                <a
                    href={`tel:${SocialNetworks.phone}`}
                    className="flex items-center group"
                >
                    <BsPhone className="text-xl ml-2 text-gray-400" />
                    <span className="font-numeric text-gray-700 group-hover:text-primary-dark transition-all duration-300">
                        {SocialNetworks.phone.replace("0098", "0")}
                    </span>
                </a>
            </li>
        </ul>
    );
};

export default Informations;
