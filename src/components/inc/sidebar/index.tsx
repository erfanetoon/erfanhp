import { SocialNetworks } from "@constants/global";
import { useLang } from "@contexts/lang";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import Contact from "./contact";
import Intro from "./intro";

const Sidebar = () => {
    const { phrases } = useLang();

    return (
        <>
            <aside className="surface hidden rounded-[32px] p-6 lg:block">
                <div className="relative mx-auto mb-8 h-56 w-48">
                    <div className="absolute start-4 top-4 h-52 w-44 rounded-[28px] bg-copper-500" />
                    <Image
                        alt="Erfan Hosseinpoor"
                        src="/images/erfan-hosseinpoor.jpg"
                        width={176}
                        height={208}
                        priority
                        className="relative h-52 w-44 rounded-[28px] object-cover ring-4 ring-[#fffdf8] dark:ring-[#1c1916]"
                    />
                </div>

                <Intro />
                <Contact />
            </aside>

            <aside className="surface rounded-[28px] p-4 lg:hidden">
                <div className="flex items-center gap-4">
                    <Image
                        alt="Erfan Hosseinpoor"
                        src="/images/erfan-hosseinpoor.jpg"
                        width={72}
                        height={72}
                        className="h-[72px] w-[72px] rounded-2xl object-cover"
                    />
                    <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-500">
                            {phrases.myJobTitle}
                        </p>
                        <h1 className="truncate font-display text-2xl">
                            {phrases.fullName}
                        </h1>
                    </div>
                </div>

                <ul className="mt-4 flex gap-2">
                    {SocialNetworks.map((item) => (
                        <li key={item.title}>
                            <a
                                href={item.link}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={phrases[item.title]}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 dark:border-white/15"
                            >
                                <item.Icon
                                    className={twMerge("text-base", item.color)}
                                />
                            </a>
                        </li>
                    ))}
                </ul>

                <Contact />
            </aside>
        </>
    );
};

export default Sidebar;
