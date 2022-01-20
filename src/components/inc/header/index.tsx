import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";

const Header = () => {
    const { pathname } = useRouter();

    return (
        <header>
            <ul className="flex items-center justify-center">
                <li className="ml-5 py-2">
                    {pathname === "/" && (
                        <div className="bg-primary rounded-lg text-white px-3 py-2 shadow-sm">
                            درباره من
                        </div>
                    )}
                    {pathname !== "/" && (
                        <Link href="/">
                            <a className="text-gray-600 hover:text-secondary-dark font-bold transition-all duration-300">
                                درباره من
                            </a>
                        </Link>
                    )}
                </li>
                <li className="ml-5">
                    {pathname === "/work_experiences" && (
                        <div className="bg-primary rounded-lg text-white px-3 py-2 shadow-sm">
                            سوابق شغلی
                        </div>
                    )}
                    {pathname !== "/work_experiences" && (
                        <Link href="/work_experiences">
                            <a className="text-gray-600 hover:text-secondary-dark font-bold transition-all duration-300">
                                سوابق شغلی
                            </a>
                        </Link>
                    )}
                </li>
                <li className="ml-5">
                    {pathname === "/educations" && (
                        <div className="bg-primary rounded-lg text-white px-3 py-2 shadow-sm">
                            تحصیلات
                        </div>
                    )}
                    {pathname !== "/educations" && (
                        <Link href="/educations">
                            <a className="text-gray-600 hover:text-secondary-dark font-bold transition-all duration-300">
                                تحصیلات
                            </a>
                        </Link>
                    )}
                </li>
                <li>
                    {pathname === "/portfolio" && (
                        <div className="bg-primary rounded-lg text-white px-3 py-2 shadow-sm">
                            نمونه کارها
                        </div>
                    )}
                    {pathname !== "/portfolio" && (
                        <Link href="/portfolio">
                            <a className="text-gray-600 hover:text-secondary-dark font-bold transition-all duration-300">
                                نمونه کارها
                            </a>
                        </Link>
                    )}
                </li>
            </ul>
        </header>
    );
};

export default Header;
