import Rating from "@components/public/rating";
import { useLang } from "@contexts/lang";
import { SkillItems } from "./settings";
import { Chip } from "@erfanetoon/react-tailwind-ui";

const SkillsContainer = () => {
    const { phrases } = useLang();

    return (
        <section className="bg-white dark:bg-gray-700 dark:text-white p-8 rounded-2xl">
            <h2 className="text-5xl font-bold flex items-center gap-12 mb-12">
                <span className="min-w-max">{phrases.skills}</span>

                <div className="bg-rose-500 h-0.5 max-w-[192px] w-full inline-block" />
            </h2>

            <section className="bg-primary-50 dark:bg-gray-800 rounded-2xl px-4 py-6 w-full mb-8">
                <h2 className="text-center text-3xl font-bold gap-12 mb-8 tracking-wider">
                    {phrases.skills + " Frontend"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {SkillItems.frontend.map((skill) => (
                        <div
                            key={skill.title}
                            className="flex items-center justify-between"
                        >
                            <h3 className="font-medium text-lg">
                                {skill.title}
                            </h3>

                            <Rating
                                value={skill.rating}
                                className="bg-primary-200 border-primary-200"
                                activeClassName="border-primary-500 bg-primary-500"
                            />
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-secondary-50 dark:bg-gray-800 rounded-2xl px-4 py-6 w-full mb-8">
                <h2 className="text-center text-3xl font-bold gap-12 mb-4 tracking-wider">
                    {phrases.skills + " Backend"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {SkillItems.backend.map((skill) => (
                        <div
                            key={skill.title}
                            className="flex items-center justify-between"
                        >
                            <h3 className="font-medium text-lg">
                                {skill.title}
                            </h3>

                            <Rating
                                value={skill.rating}
                                className="bg-secondary-200 border-secondary-200"
                                activeClassName="border-secondary-500 bg-secondary-500"
                            />
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-tertiary-50 dark:bg-gray-800 rounded-2xl px-4 py-6 w-full mb-8">
                <h2 className="text-center text-3xl font-bold gap-12 mb-4 tracking-wider">
                    {phrases.skills + " Master"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {SkillItems.master.map((skill) => (
                        <div
                            key={skill.title}
                            className="flex items-center justify-between"
                        >
                            <h3 className="font-medium text-lg">
                                {skill.title}
                            </h3>

                            <Rating
                                value={skill.rating}
                                className="bg-tertiary-200 border-tertiary-200"
                                activeClassName="border-tertiary-500 bg-tertiary-500"
                            />
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-yellow-50 dark:bg-gray-800 rounded-2xl px-4 py-6 w-full">
                <h2 className="text-center text-3xl font-bold gap-12 mb-4 tracking-wider">
                    Soft Skills
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {SkillItems.soft.map((skill) => (
                        <Chip
                            key={skill.title}
                            size="xs"
                            color="yellow"
                            variant="outlined"
                        >
                            <h3 className="font-medium text-lg">
                                {skill.title}
                            </h3>
                        </Chip>
                    ))}
                </div>
            </section>
        </section>
    );
};

export default SkillsContainer;
