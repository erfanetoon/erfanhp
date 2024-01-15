import { FC } from "react";
import { IconBaseProps } from "react-icons";
import { VscHome } from "react-icons/vsc";
import { ImCogs } from "react-icons/im";
import { MdWork } from "react-icons/md";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";

export const HeaderItems: {
    title: TWords;
    link: string;
    Icon: FC<IconBaseProps>;
}[] = [
    {
        title: "home",
        link: "/",
        Icon: VscHome,
    },
    {
        title: "skills",
        link: "/skills",
        Icon: ImCogs,
    },
    {
        title: "workExperiences",
        link: "/work-experiences",
        Icon: MdWork,
    },
    {
        title: "portfolio",
        link: "/portfolio",
        Icon: HiOutlineClipboardDocumentList,
    },
];

