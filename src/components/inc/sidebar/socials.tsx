import React from "react";
import { SocialNetworks } from "@constants/global";
import {
    BsGithub,
    BsLinkedin,
    BsStackOverflow,
    BsTelegram,
} from "react-icons/bs";

const Socials = () => {
    return (
        <div className="flex items-center justify-center mb-6">
            <div className="mx-2">
                <a
                    href={SocialNetworks.linkedin}
                    className="text-gray-500 hover:text-blue-800 transition-all duration-300"
                    target="_blank"
                    rel="noreferrer"
                >
                    <BsLinkedin className="text-2xl" />
                </a>
            </div>
            <div className="mx-2">
                <a
                    href={SocialNetworks.github}
                    className="text-gray-500 hover:text-gray-700 transition-all duration-300"
                    target="_blank"
                    rel="noreferrer"
                >
                    <BsGithub className="text-2xl" />
                </a>
            </div>
            <div className="mx-2">
                <a
                    href={SocialNetworks.stack}
                    className="text-gray-500 hover:text-yellow-500 transition-all duration-300"
                    target="_blank"
                    rel="noreferrer"
                >
                    <BsStackOverflow className="text-2xl" />
                </a>
            </div>
            <div className="mx-2">
                <a
                    href={SocialNetworks.telegram}
                    className="text-gray-500 hover:text-blue-400 transition-all duration-300"
                    target="_blank"
                    rel="noreferrer"
                >
                    <BsTelegram className="text-2xl" />
                </a>
            </div>
        </div>
    );
};

export default Socials;
