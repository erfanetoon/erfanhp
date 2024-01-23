import { useLang } from "@contexts/lang";
import { Button, Chip } from "@erfanetoon/react-tailwind-ui";
import { WorkExperienceItems } from "./settings";
import { twMerge } from "tailwind-merge";

const WorkExperiencesContainer = () => {
    const { phrases } = useLang();

    return (
        <section className="bg-white dark:bg-gray-700 dark:text-white p-8 rounded-2xl">
            <h2 className="text-5xl font-bold flex items-center gap-12 mb-12">
                <span className="min-w-max">{phrases.workExperiences}</span>

                <div className="bg-rose-500 h-0.5 max-w-[192px] w-full inline-block" />
            </h2>

            <section className="grid grid-cols-1 gap-4">
                {WorkExperienceItems.map((experience) => (
                    <article
                        key={experience.company}
                        className={twMerge(
                            "dark:bg-gray-800 rounded-2xl p-6",
                            experience.colorClassName
                        )}
                    >
                        <h3 className="font-bold text-3xl">
                            {experience.title}
                        </h3>

                        <h4 className="mb-1 font-medium">
                            {phrases[experience.company] +
                                " - " +
                                phrases[experience.type]}
                        </h4>

                        <p className="text-gray-500 font-medium text-sm mb-4">
                            {phrases[experience.duration]}
                        </p>

                        <div className="flex items-center gap-4 mb-4">
                            {experience.links.map((tag) => (
                                <a key={tag.title} href={tag.link}  target="_blank">
                                    <Button color={experience.color}>
                                        {phrases[tag.title]}
                                    </Button>
                                </a>
                            ))}
                        </div>

                        <div className="flex items-center flex-wrap gap-2 border-t pt-4">
                            {experience.tags.map((tag) => (
                                <Chip
                                    key={tag}
                                    variant="outlined"
                                    size="xs"
                                    color={experience.color}
                                >
                                    {tag}
                                </Chip>
                            ))}
                        </div>
                    </article>
                ))}
            </section>
        </section>
    );
};

export default WorkExperiencesContainer;
