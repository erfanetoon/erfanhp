import { FC } from "react";

interface Props {
    eyebrow?: string;
    title: string;
    description?: string;
}

const SectionTitle: FC<Props> = ({ eyebrow, title, description }) => {
    return (
        <header className="mb-8 max-w-3xl">
            {eyebrow ? (
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-500">
                    {eyebrow}
                </p>
            ) : null}

            <h2 className="font-display text-3xl leading-tight sm:text-5xl">
                {title}
            </h2>

            {description ? (
                <p className="mt-4 text-base leading-8 text-ink/70 dark:text-[#f6f1e8]/70">
                    {description}
                </p>
            ) : null}
        </header>
    );
};

export default SectionTitle;
