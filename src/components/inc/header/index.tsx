import { useDark } from "@contexts/dark";
import { useLang } from "@contexts/lang";
import Link from "next/link";
import { BsList, BsSun } from "react-icons/bs";
import { HeaderItems } from "./settings";

const Header = () => {
    const { phrases } = useLang();

    const { handleChange } = useDark();

    return (
        <div className="bg-white dark:bg-gray-700 dark:text-white p-4 flex items-center rounded-2xl">
            <div className="block sm:hidden relative group">
                <div className="h-12 w-12 rounded-full dark:bg-gray-800 bg-gray-100 dark:shadow-gray-700 flex items-center justify-center cursor-pointer">
                    <BsList className="text-2xl dark:text-white" />
                </div>

                <div className="absolute w-40 top-full rounded-2xl p-2 shadow start-0 bg-white dark:bg-gray-700 dark:text-white opacity-0 -z-10 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 group-hover:z-auto">
                    {HeaderItems.map((item) => (
                        <Link
                            key={item.title}
                            href={item.link}
                            className="hover:bg-rose-500 hover:text-white transition-all duration-300 w-full text-gray-500 dark:text-gray-100 p-2 flex items-center gap-1 rounded-2xl"
                        >
                            <item.Icon className="text-3xl" />

                            <div className="font-medium">
                                {phrases[item.title]}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className=" items-stretch w-full h-full gap-4 hidden sm:inline-flex">
                {HeaderItems.map((item) => (
                    <Link
                        key={item.title}
                        href={item.link}
                        className="max-w-[104px] hover:bg-rose-500 hover:text-white transition-all duration-300 w-full text-gray-500 dark:text-gray-100 bg-gray-100 dark:bg-gray-800 p-2 flex flex-col items-center justify-center gap-1 rounded-2xl"
                    >
                        <item.Icon className="text-3xl" />

                        <div className="font-medium">{phrases[item.title]}</div>
                    </Link>
                ))}
            </div>

            <div className="ms-auto">
                <div
                    className="h-12 w-12 rounded-full dark:bg-gray-800 bg-gray-100 dark:shadow-gray-700 flex items-center justify-center cursor-pointer"
                    onClick={handleChange}
                >
                    <BsSun className="text-2xl dark:text-white" />
                </div>
            </div>
        </div>
    );
};

export default Header;
