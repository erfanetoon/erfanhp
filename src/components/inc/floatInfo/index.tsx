import { ContactInfo, SocialNetworks } from "@constants/global";
import { useLang } from "@contexts/lang";
import { IconButton } from "@erfanetoon/react-tailwind-ui";
import Image from "next/image";
import { BsEnvelopeCheck, BsTelephone } from "react-icons/bs";
import { twMerge } from "tailwind-merge";

const FloatInfo = () => {
    const { phrases } = useLang();

    return (
        <div className="fixed bottom-0 bg-white dark:bg-gray-700 right-0 left-0 py-4 shadow-xl z-50">
            <div className="app-container">
                <section className="relative">
                    <Image
                        fill
                        className="!h-20 !w-20 xs:!h-24 xs:!w-24 !-top-20 xs:!-top-full xs:!-mt-4 !start-1/2 xs:!start-0 ltr:-translate-x-1/2 rtl:translate-x-1/2 xs:!translate-x-0 rounded-2xl"
                        alt="Erfan Hosseinpoor - عرفان حسین پور"
                        src="/images/erfan-hosseinpoor.jpg"
                    />

                    <div className="grid xs:grid-cols-12 sm:grid-cols-2 items-center">
                        <section className="text-center xs:text-start mb-4 xs:mb-0 xs:col-span-7 sm:col-span-1">
                            <h1 className="text-3xl font-medium mb-1 dark:text-white">
                                {phrases.fullName}
                            </h1>

                            <h2 className="text-lg text-gray-500 dark:text-gray-300">
                                {phrases.myJobTitle}
                            </h2>
                        </section>

                        <section className="xs:col-span-5 sm:col-span-1">
                            <ul className="flex items-center justify-center xs:justify-end mb-2">
                                <li>
                                    <a href={"tel:" + ContactInfo.email}>
                                        <IconButton
                                            size="sm"
                                            color="gray"
                                            className="mx-1"
                                        >
                                            <BsEnvelopeCheck
                                                className={twMerge(
                                                    "text-xl text-white"
                                                )}
                                            />
                                        </IconButton>
                                    </a>
                                </li>

                                <li>
                                    <a href={"tel:" + ContactInfo.phone}>
                                        <IconButton
                                            size="sm"
                                            color="emerald"
                                            className="mx-1"
                                        >
                                            <BsTelephone
                                                className={twMerge(
                                                    "text-xl text-white"
                                                )}
                                            />
                                        </IconButton>
                                    </a>
                                </li>
                            </ul>

                            <ul className="flex items-center justify-center xs:justify-end">
                                {SocialNetworks.map((item, i) => (
                                    <li key={i}>
                                        <a
                                            href={item.link}
                                            target="_blank"
                                            className="inline-block"
                                        >
                                            <div className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-100 mx-1 rounded-2xl transition-all duration-300">
                                                <item.Icon
                                                    className={twMerge(
                                                        "text-xl",
                                                        item.color
                                                    )}
                                                />
                                            </div>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>
                </section>
            </div>

            <style>{`
                body {
                    padding-bottom: 246px
                }

                @media screen and (min-width: 480px) {
                    body {
                        padding-bottom: 180px
                    }
                }

                @media screen and (min-width: 1024px) {
                    body {
                        padding-bottom: 0
                    }
                }
            `}</style>
        </div>
    );
};

export default FloatInfo;

