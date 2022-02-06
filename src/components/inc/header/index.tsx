import { useLang } from "@contexts/lang";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { BiMenu } from "react-icons/bi";
import { MenuItems } from "./settings";

const Header = () => {
    const { Translate } = useLang();
    const { pathname } = useRouter();

    const [isOpenAbsoluteMenu, setIsOpenAbsoluteMenu] = useState(false);

    useEffect(() => {
        if (!isOpenAbsoluteMenu) {
            return;
        }

        window.addEventListener("click", handleClickWindow);
    }, [isOpenAbsoluteMenu]);

    const handleOpenAbsoluteMenu = () => {
        setIsOpenAbsoluteMenu(!isOpenAbsoluteMenu);
    };

    const handleClickWindow = () => {
        setIsOpenAbsoluteMenu(false);

        window.removeEventListener("click", handleClickWindow);
    };

    return (
        <>
            <header className="hidden sm:flex items-stretch">
                <nav className="mr-auto w-full md:w-max bg-white rounded-t-3xl px-8 py-2">
                    <ul className="flex items-center justify-center px-12">
                        {MenuItems.map(
                            (item: { link: string; text: any }, i) => (
                                <li key={i} className="ml-5 py-2">
                                    {pathname === item.link && (
                                        <div className="bg-secondary rounded-full text-white px-6 py-2 shadow-sm">
                                            {Translate(item.text)}
                                        </div>
                                    )}

                                    {pathname !== item.link && (
                                        <Link href={item.link}>
                                            <a className="text-gray-600 hover:text-secondary-dark transition-all duration-300">
                                                {Translate(item.text)}
                                            </a>
                                        </Link>
                                    )}
                                </li>
                            )
                        )}
                    </ul>
                </nav>
            </header>

            {/* Absolute Menu Items */}
            <section className="absolute right-2 top-2 sm:hidden">
                <div
                    className="h-10 w-10 bg-primary text-white flex items-center justify-center shadow rounded-full cursor-pointer"
                    onClick={handleOpenAbsoluteMenu}
                >
                    <BiMenu className="text-2xl" />
                </div>
                <ul
                    onClick={(e) => e.stopPropagation()}
                    className={`bg-white py-2 px-6 rounded-2xl shadow transition-all duration-300 ${
                        isOpenAbsoluteMenu
                            ? "opacity-100 visible z-50"
                            : "opacity-0 invisible -z-10"
                    }`}
                >
                    {MenuItems.map((item: { link: string; text: any }, i) => (
                        <li key={i} className="py-1.5 text-center block">
                            {pathname === item.link && (
                                <div className="bg-secondary rounded-full text-white px-4 py-1 shadow-sm">
                                    {Translate(item.text)}
                                </div>
                            )}

                            {pathname !== item.link && (
                                <Link href={item.link}>
                                    <a className="text-gray-600 hover:text-secondary-dark transition-all duration-300">
                                        {Translate(item.text)}
                                    </a>
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </section>
        </>
    );
};

export default Header;
