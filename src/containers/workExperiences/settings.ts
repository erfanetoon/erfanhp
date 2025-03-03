import { Colors } from "@erfanetoon/react-tailwind-ui/types/global";

export const WorkExperienceItems: {
    title: string;
    company: TWords;
    type: TWords;
    duration: TWords;
    color: Colors;
    colorClassName: string;
    links: {
        title: TWords;
        link: string;
    }[];
    tags: string[];
}[] = [
    {
        title: "Frontend Developer",
        company: "faradidTitle",
        type: "fullTime",
        duration: "faradidDuration",
        color: "primary",
        colorClassName: "bg-primary-50",
        links: [
            {
                title: "kojaLink",
                link: "https://koja.co",
            },
        ],
        tags: [
            "React",
            "Javascript",
            "Typescript",
            "Nextjs",
            "Open Layers",
            "Vite",
            "Mantine UI",
            "Tailwind",
            "Sass",
            "CI/CD",
            "ESLint/Prettier",
            "Redux",
            "Git/Gitlab",
        ],
    },
    {
        title: "Full Stack Engineer",
        company: "wincaTitle",
        type: "partTime",
        duration: "wincaDuration",
        color: "secondary",
        colorClassName: "bg-secondary-50",
        links: [
            {
                title: "wincaLink",
                link: "https://winca.ir",
            },
            {
                title: "vocalLink",
                link: "https://vocal-co.ir",
            },
            {
                title: "monitorTamiratLink",
                link: "https://monitortamirat.ir",
            },
        ],
        tags: [
            "React",
            "Javascript",
            "Typescript",
            "Nextjs",
            "Vite",
            "Tailwind",
            "Bootstrap",
            "Sass",
            "ESLint/Prettier",
            "Git/Gitlab",
            "Nestjs",
            "Nodejs",
            "Mysql",
            "TypeORM",
        ],
    },
    {
        title: "Frontend Developer",
        company: "karanTitle",
        type: "fullTime",
        duration: "karanDuration",
        color: "yellow",
        colorClassName: "bg-yellow-50",
        links: [
            {
                title: "karanLink",
                link: "https://karan.ir",
            },
        ],
        tags: [
            "React",
            "Javascript",
            "Typescript",
            "Nextjs",
            "Material UI",
            "Bootstrap",
            "Sass",
            "ESLint/Prettier",
            "Git/Gitlab",
            "Redux",
            "Webpack",
            "Firebase",
            "Storybook",
        ],
    },
    {
        title: "React Bootcamp (Teacher Assistant)",
        company: "maktabSharifTitle",
        type: "fullTime",
        duration: "maktabSharifDuration",
        color: "orange",
        colorClassName: "bg-orange-50",
        links: [],
        tags: ["React", "Javascript", "Bootstrap", "Git/Github"],
    },
    {
        title: "Frontend Developer",
        company: "aryanaDesignTitle",
        type: "fullTime",
        duration: "aryanaDesignDuration",
        color: "lime",
        colorClassName: "bg-lime-50",
        links: [],
        tags: [
            "React",
            "Javascript",
            "Nextjs",
            "Material UI",
            "Bootstrap",
            "Sass",
            "ESLint/Prettier",
            "Git/Gitlab",
        ],
    },
];
