import SectionTitle from "@components/public/sectionTitle";
import { useLang } from "@contexts/lang";
import { useResume } from "../../content/resume";
import Link from "next/link";
import ProjectCard from "@components/public/projectCard";
import Tools from "./tools";

const HomeContainer = () => {
    const { phrases } = useLang();
    const copy = useResume();

    return (
        <div className="space-y-6">
            <section className="surface rounded-[32px] p-6 sm:p-8">
                <SectionTitle eyebrow={phrases.aboutMe} title={copy.headline} />
                <div className="max-w-3xl space-y-4">
                    {copy.about.map((paragraph) => (
                        <p
                            key={paragraph.slice(0, 32)}
                            className="text-base leading-8 text-ink/75 dark:text-[#f6f1e8]/75 sm:text-lg"
                        >
                            {paragraph}
                        </p>
                    ))}
                </div>

                <dl className="mt-8 grid grid-cols-2 gap-3">
                    {copy.stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-3xl bg-black/[0.03] px-4 py-4 dark:bg-white/[0.04]"
                        >
                            <dt className="font-display text-3xl text-copper-500">
                                {stat.value}
                            </dt>
                            <dd className="mt-1 text-sm leading-6 text-ink/65 dark:text-white/65">
                                {stat.label}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section>
                <h2 className="mb-4 font-display text-3xl">{copy.focusTitle}</h2>
                <div className="grid gap-4 md:grid-cols-3">
                {copy.focus.map((item, index) => (
                    <article key={item.title} className="surface rounded-[28px] p-6">
                        <p className="font-display text-sm text-copper-500">
                            0{index + 1}
                        </p>
                        <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-ink/70 dark:text-white/70">
                            {item.text}
                        </p>
                    </article>
                ))}
                </div>
            </section>

            <section className="surface rounded-[32px] p-6 sm:p-8">
                <div className="mb-2 flex items-end justify-between gap-4">
                    <SectionTitle title={copy.featured} description={copy.featuredLead} />
                    <Link
                        href="/portfolio"
                        className="mb-8 hidden shrink-0 text-sm font-semibold text-copper-500 sm:inline"
                    >
                        {phrases.portfolio}
                    </Link>
                </div>

                <div className="space-y-4">
                    {copy.projects
                        .filter((project) => project.image)
                        .slice(0, 2)
                        .map((project) => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                </div>
            </section>

            <section className="grid gap-4 md:grid-cols-2">
                <article className="surface rounded-[28px] p-6">
                    <h2 className="font-display text-3xl">{copy.educationTitle}</h2>
                    <p className="mt-4 text-lg font-medium">{copy.degree}</p>
                    <p className="mt-1 text-ink/70 dark:text-white/70">{copy.school}</p>
                    <p className="mt-3 text-sm font-medium text-copper-500">
                        {copy.studyDuration}
                    </p>
                </article>

                <article className="surface rounded-[28px] p-6">
                    <h2 className="font-display text-3xl">{copy.languagesTitle}</h2>
                    <ul className="mt-4 space-y-3">
                        {copy.languages.map((language) => (
                            <li
                                key={language.name}
                                className="flex items-center justify-between gap-4 border-b border-black/5 pb-3 last:border-0 dark:border-white/10"
                            >
                                <span className="font-medium">{language.name}</span>
                                <span className="text-sm text-ink/60 dark:text-white/60">
                                    {language.level}
                                </span>
                            </li>
                        ))}
                    </ul>
                </article>
            </section>

            <Tools />
        </div>
    );
};

export default HomeContainer;
