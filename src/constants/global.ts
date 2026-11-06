import { FC } from "react";
import { IconBaseProps } from "react-icons";
import {
    BsGithub,
    BsLinkedin,
    BsStackOverflow,
    BsTelegram,
} from "react-icons/bs";

export const SocialNetworks: Array<{
    title: TWords;
    link: string;
    color: string;
    Icon: FC<IconBaseProps>;
}> = [
    {
        title: "stackOverflow",
        link: "https://stackoverflow.com/users/9088089/erfan-hosseinpoor",
        color: "text-orange-500",
        Icon: BsStackOverflow,
    },
    {
        title: "linkedin",
        link: "https://www.linkedin.com/in/erfanetoon",
        color: "text-blue-500",

        Icon: BsLinkedin,
    },
    {
        title: "github",
        link: "https://github.com/erfanetoon",
        color: "text-ink dark:text-[#f6f1e8]",
        Icon: BsGithub,
    },
    {
        title: "telegram",
        link: "https://t.me/erfanhp77",
        color: "text-blue-500",
        Icon: BsTelegram,
    },
];

export const ContactInfo = {
    email: "erfanhoseinpor@gmail.com",
    phone: "+989393717368",
};

