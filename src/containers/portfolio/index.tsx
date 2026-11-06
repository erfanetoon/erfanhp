import ProjectCard from "@components/public/projectCard";
import SectionTitle from "@components/public/sectionTitle";
import { useResume } from "../../content/resume";
import { useLang } from "@contexts/lang";

const PortfoliContainer = () => {
    const { phrases } = useLang();
    const copy = useResume();

    return (
        <section className="surface rounded-[32px] p-6 sm:p-8">
            <SectionTitle
                title={phrases.portfolio}
                description={copy.featuredLead}
            />

            <div className="space-y-5">
                {copy.projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
        </section>
    );
};

export default PortfoliContainer;
