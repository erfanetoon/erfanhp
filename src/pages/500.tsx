import { useLang } from "@contexts/lang";

const ServerError = () => {
    const { phrases } = useLang();

    return (
        <div className="app-container flex min-h-screen items-center py-16">
            <div className="surface mx-auto w-full max-w-xl rounded-[32px] px-6 py-14">
                <p className="font-display text-6xl text-copper-500">500</p>
                <h1 className="mt-4 font-display text-3xl">{phrases["500.title"]}</h1>
                <p className="mt-3 text-ink/70 dark:text-white/70">
                    {phrases["500.description"]}
                </p>
            </div>
        </div>
    );
};

export default ServerError;
