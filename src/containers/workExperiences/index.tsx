import SectionTitle from "@components/public/sectionTitle";
import { useResume } from "../../content/resume";
import { useLang } from "@contexts/lang";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

const WorkExperiencesContainer = () => {
    const { phrases } = useLang();
    const copy = useResume();

    return (
        <div className="space-y-6">
            <section className="surface rounded-[32px] p-6 sm:p-8">
                <SectionTitle title={phrases.workExperiences} />

                <ol className="relative space-y-8 border-s border-copper-500/40 ps-6">
                    {copy.experiences.map((experience) => (
                        <li key={experience.company} className="relative">
                            <span className="absolute -start-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-paper bg-copper-500 dark:border-[#110f0d]" />

                            <article>
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="font-display text-3xl">
                                        {experience.role}
                                    </h3>
                                    <span className="rounded-full bg-copper-500/10 px-3 py-1 text-xs font-semibold text-copper-700 dark:text-copper-300">
                                        {experience.type}
                                    </span>
                                </div>

                                <p className="mt-1 text-lg font-medium">
                                    {experience.company}
                                </p>
                                <p className="mt-1 text-sm text-ink/55 dark:text-white/55">
                                    {experience.duration}
                                </p>

                                <ul className="mt-4 space-y-2">
                                    {experience.highlights.map((highlight) => (
                                        <li
                                            key={highlight}
                                            className="relative ps-4 text-sm leading-7 text-ink/75 before:absolute before:start-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-copper-500 dark:text-white/75"
                                        >
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>

                                {experience.links.length ? (
                                    <div className="mt-4 flex flex-wrap gap-3">
                                        {experience.links.map((link) => (
                                            <a
                                                key={link.href}
                                                href={link.href}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1 text-sm font-semibold text-copper-500"
                                            >
                                                {link.label}
                                                <HiOutlineArrowUpRight />
                                            </a>
                                        ))}
                                    </div>
                                ) : null}

                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {experience.tags.map((tag) => (
                                        <li
                                            key={tag}
                                            className="rounded-full border border-black/10 px-2.5 py-1 text-xs dark:border-white/15"
                                        >
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="surface rounded-[32px] p-6 sm:p-8">
                <h2 className="font-display text-3xl">{copy.educationTitle}</h2>
                <p className="mt-3 text-lg font-medium">{copy.degree}</p>
                <p className="text-ink/70 dark:text-white/70">{copy.school}</p>
                <p className="mt-2 text-sm font-medium text-copper-500">
                    {copy.studyDuration}
                </p>
            </section>
        </div>
    );
};

export default WorkExperiencesContainer;
