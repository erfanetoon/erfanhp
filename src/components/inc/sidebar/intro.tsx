import { SocialNetworks } from "@constants/global";
import { useLang } from "@contexts/lang";
import { twMerge } from "tailwind-merge";

const Intro = () => {
    const { phrases } = useLang();

    return (
        <>
            <h1 className="text-3xl font-medium mb-2 dark:text-white">
                {phrases.fullName}
            </h1>

            <h2 className="mb-6 text-lg text-gray-500 dark:text-gray-300">
                {phrases.myJobTitle}
            </h2>

            <ul className="flex items-center justify-center">
                {SocialNetworks.map((item, i) => (
                    <li key={i}>
                        <a
                            href={item.link}
                            target="_blank"
                            className="inline-block"
                        >
                            <div className="w-11 h-11 flex items-center justify-center bg-gray-100 dark:bg-gray-800 mx-1 rounded-2xl">
                                <item.Icon
                                    className={twMerge("text-2xl", item.color)}
                                />
                            </div>
                        </a>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default Intro;

