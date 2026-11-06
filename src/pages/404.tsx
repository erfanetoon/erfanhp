import { useLang } from "@contexts/lang";
import Link from "next/link";

const NotFound = () => {
    const { phrases } = useLang();

    return (
        <div className="app-container flex min-h-screen items-center py-16">
            <div className="surface mx-auto w-full max-w-xl rounded-[32px] px-6 py-14 text-center">
                <p className="font-display text-6xl text-copper-500">404</p>
                <h1 className="mt-4 font-display text-3xl">{phrases["404.title"]}</h1>
                <p className="mt-3 text-ink/70 dark:text-white/70">
                    {phrases["404.description"]}
                </p>
                <Link
                    href="/"
                    className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper dark:bg-[#f6f1e8] dark:text-ink"
                >
                    {phrases["404.backToHome"]}
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
