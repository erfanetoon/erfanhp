import SectionTitle from "@components/public/sectionTitle";
import { useResume } from "../../content/resume";
import { useLang } from "@contexts/lang";

const SkillsContainer = () => {
    const { phrases } = useLang();
    const copy = useResume();

    return (
        <section className="surface rounded-[32px] p-6 sm:p-8">
            <SectionTitle title={phrases.skills} description={copy.skillsLead} />

            <div className="space-y-8">
                {copy.skillGroups.map((group) => (
                    <section key={group.title}>
                        <h3 className="mb-3 font-display text-2xl">{group.title}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {group.items.map((item) => (
                                <li
                                    key={item}
                                    className="rounded-full bg-black/[0.04] px-3 py-1.5 text-sm dark:bg-white/[0.06]"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </section>
    );
};

export default SkillsContainer;
