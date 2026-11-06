import { Project, useResume } from "../../../content/resume";
import { FC } from "react";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

interface Props {
    project: Project;
}

const ProjectCard: FC<Props> = ({ project }) => {
    const copy = useResume();

    return (
        <article className="overflow-hidden rounded-[28px] border border-black/5 bg-white/80 dark:border-white/10 dark:bg-black/20">
            {project.image ? (
                <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block bg-white p-3 sm:p-4 dark:bg-[#14110e]"
                >
                    <div className="overflow-hidden rounded-2xl bg-white">
                        <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#f6f1e8] px-3 py-2.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#e07a4a]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#e2b15a]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#7dcea0]" />
                            <span
                                className="ms-2 truncate text-xs text-ink/55"
                                dir="ltr"
                            >
                                {project.host}
                            </span>
                        </div>
                        <img
                            src={project.image}
                            alt={project.title}
                            className="aspect-[16/10] w-full bg-white object-cover object-top"
                        />
                    </div>
                </a>
            ) : null}

            <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-500">
                        {project.context}
                    </p>
                    <span className="rounded-full bg-black/[0.05] px-2.5 py-1 text-[11px] font-medium dark:bg-white/10">
                        {project.role}
                    </span>
                </div>

                <h3 className="mt-2 font-display text-3xl leading-tight">
                    {project.title}
                </h3>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-ink/75 dark:text-white/75">
                    {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <li
                            key={tag}
                            className="rounded-full border border-black/10 px-2.5 py-1 text-xs dark:border-white/15"
                        >
                            {tag}
                        </li>
                    ))}
                </ul>

                {project.href ? (
                    <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-copper-500"
                    >
                        {copy.viewProject}
                        <HiOutlineArrowUpRight />
                    </a>
                ) : (
                    <p className="mt-5 text-sm font-semibold text-ink/50 dark:text-white/50">
                        {project.privateLabel}
                    </p>
                )}
            </div>
        </article>
    );
};

export default ProjectCard;
