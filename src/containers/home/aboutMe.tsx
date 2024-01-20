import { useLang } from "@contexts/lang";

const AboutMe = () => {
    const { phrases } = useLang();

    return (
        <section className="mb-12">
            <h2 className="text-5xl font-bold flex items-center gap-12 mb-4">
                <span className="min-w-max">{phrases.aboutMe}</span>

                <div className="bg-rose-500 h-0.5 max-w-[192px] w-full inline-block" />
            </h2>

            <p className="text-gray-700 dark:text-white leading-10 text-lg">
                {phrases["aboutMe.description"]}
            </p>
        </section>
    );
};

export default AboutMe;

