import { SocialNetworks } from "@constants/global";
import { useLang } from "@contexts/lang";
import { twMerge } from "tailwind-merge";

const Intro = () => {
    const { phrases } = useLang();

    return (
        <div className="text-center">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-500">
                {phrases.myJobTitle}
            </p>

            <h1 className="font-display text-3xl leading-tight">{phrases.fullName}</h1>

            <ul className="mt-5 flex items-center justify-center gap-2">
                {SocialNetworks.map((item) => (
                    <li key={item.title}>
                        <a
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={phrases[item.title]}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 transition hover:-translate-y-0.5 hover:border-copper-500 dark:border-white/15"
                        >
                            <item.Icon className={twMerge("text-lg", item.color)} />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Intro;
