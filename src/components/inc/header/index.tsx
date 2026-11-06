import { storeLocale } from "@constants/preferences";
import { useLang } from "@contexts/lang";
import { useDark } from "@contexts/dark";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { BsMoon, BsSun } from "react-icons/bs";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { HeaderItems } from "./settings";

/** Flip to true when the EN / فارسی switch should return to the header. */
const showLanguageSwitch = false;

const Header = () => {
    const { phrases } = useLang();
    const { isDark, handleChange } = useDark();
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const nextLocale = router.locale === "fa" ? "en" : "fa";

    const isActive = (link: string) =>
        link === "/" ? router.pathname === "/" : router.pathname.startsWith(link);

    return (
        <div>
            <div className="surface flex items-center gap-2 rounded-full px-2 py-2 sm:px-3">
                <Link
                    href="/"
                    className="font-display hidden h-11 items-center px-3 text-lg sm:inline-flex"
                >
                    EH
                </Link>

                <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full sm:hidden"
                    aria-expanded={open}
                    aria-label="Menu"
                    onClick={() => setOpen((value) => !value)}
                >
                    {open ? (
                        <HiOutlineX className="text-2xl" />
                    ) : (
                        <HiOutlineMenuAlt3 className="text-2xl" />
                    )}
                </button>

                <nav className="hidden min-w-0 flex-1 items-center gap-1 sm:flex">
                    {HeaderItems.map((item) => (
                        <Link
                            key={item.title}
                            href={item.link}
                            className={
                                isActive(item.link)
                                    ? "rounded-full bg-ink px-3 py-2 text-sm font-medium text-paper dark:bg-[#f6f1e8] dark:text-ink"
                                    : "rounded-full px-3 py-2 text-sm font-medium text-ink transition hover:bg-black/5 dark:text-[#f6f1e8] dark:hover:bg-white/10"
                            }
                        >
                            {phrases[item.title]}
                        </Link>
                    ))}
                </nav>

                <div className="ms-auto flex items-center gap-1">
                    {showLanguageSwitch ? (
                        <Link
                            href={router.asPath}
                            locale={nextLocale}
                            onClick={() => storeLocale(nextLocale)}
                            className="inline-flex h-11 items-center rounded-full px-3 text-sm font-semibold"
                        >
                            {nextLocale === "fa" ? "فارسی" : "EN"}
                        </Link>
                    ) : null}

                    <button
                        type="button"
                        onClick={handleChange}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/5 dark:bg-white/10"
                        aria-label={isDark ? "Light mode" : "Dark mode"}
                    >
                        {isDark ? <BsSun /> : <BsMoon />}
                    </button>
                </div>
            </div>

            {open ? (
                <nav className="surface mt-2 grid gap-1 rounded-3xl p-2 sm:hidden">
                    {HeaderItems.map((item) => (
                        <Link
                            key={item.title}
                            href={item.link}
                            onClick={() => setOpen(false)}
                            className={
                                isActive(item.link)
                                    ? "rounded-2xl bg-ink px-4 py-3 font-medium text-paper dark:bg-[#f6f1e8] dark:text-ink"
                                    : "rounded-2xl px-4 py-3 font-medium"
                            }
                        >
                            {phrases[item.title]}
                        </Link>
                    ))}
                </nav>
            ) : null}
        </div>
    );
};

export default Header;
