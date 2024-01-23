import { useLang } from "@contexts/lang";
import { PortfolioItems } from "./settings";
import { twMerge } from "tailwind-merge";
import { Button, Chip } from "@erfanetoon/react-tailwind-ui";
import { BsGithub, BsStackOverflow } from "react-icons/bs";

const PortfoliContainer = () => {
    const { phrases } = useLang();

    return (
        <section className="bg-white dark:bg-gray-700 dark:text-white p-8 rounded-2xl">
            <h2 className="text-5xl font-bold flex items-center gap-12 mb-4">
                <span className="min-w-max">{phrases.portfolio}</span>

                <div className="bg-rose-500 h-0.5 max-w-[192px] w-full inline-block" />
            </h2>

            <div className="mb-12 flex items-center justify-end gap-2">
                <Button
                    className="flex items-center gap-1"
                    icon={<BsGithub />}
                    size="sm"
                    color="gray"
                    variant="outlined_filled"
                >
                    {phrases.github}
                </Button>

                <Button
                    className="flex items-center gap-1"
                    icon={<BsStackOverflow />}
                    size="sm"
                    color="orange"
                    variant="outlined_filled"
                >
                    {phrases.stackOverflow}
                </Button>
            </div>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PortfolioItems.map((portfolio) => (
                    <a
                        key={portfolio.title}
                        href={portfolio.link}
                        target="_blank"
                        className="block"
                    >
                        <article
                            className={twMerge(
                                "dark:bg-gray-800 rounded-2xl p-6",
                                portfolio.colorClassName
                            )}
                        >
                            <p className="text-sm font-medium text-gray-500">
                                {portfolio.type}
                            </p>

                            <a href={portfolio.link} target="_blank">
                                <h3 className="font-bold text-3xl mb-4">
                                    {phrases[portfolio.title]}
                                </h3>
                            </a>

                            <div className="flex items-center flex-wrap gap-2 border-t pt-4">
                                {portfolio.tags.map((tag) => (
                                    <Chip
                                        key={tag}
                                        variant="outlined"
                                        size="xs"
                                        color={portfolio.color}
                                    >
                                        {tag}
                                    </Chip>
                                ))}
                            </div>
                        </article>
                    </a>
                ))}
            </section>
        </section>
    );
};

export default PortfoliContainer;

