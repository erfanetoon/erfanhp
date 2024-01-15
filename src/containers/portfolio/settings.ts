import { Colors } from "@erfanetoon/react-tailwind-ui/types/global";

export const PortfolioItems: {
    title: TWords;
    type: string;
    link: string;
    color: Colors;
    colorClassName: string;
    tags: string[];
}[] = [
    {
        type: "Maintainer",
        title: "tailwindUiComponents",
        link: "https://www.npmjs.com/package/@erfanetoon/react-tailwind-ui",
        color: "secondary",
        colorClassName: "bg-secondary-50",
        tags: ["React", "Javascript", "Typescript", "Tailwind", "Sass"],
    },
    {
        type: "Frontend Developer",
        title: "laravelRedisGUI",
        link: "https://github.com/behzadhosseinpoor/laravel-redis-gui",
        color: "primary",
        colorClassName: "bg-primary-50",
        tags: ["React", "Javascript", "Typescript", "Tailwind", "Sass"],
    },
    {
        type: "Fullstack Developer",
        title: "irpishbiniV2",
        link: "https://v2.irpishbini.ir",
        color: "cyan",
        colorClassName: "bg-cyan-50",
        tags: [
            "React",
            "Javascript",
            "Typescript",
            "Nextjs",
            "Tailwind",
            "Sass",
            "ESLint/Prettier",
            "Git/Gitlab",
            "Express",
            "Graphql",
            "MongoDB",
            "Mongoose",
        ],
    },
    {
        type: "Frontend Developer",
        title: "irpishbiniV1",
        link: "https://irpishbini.ir",
        color: "fuchsia",
        colorClassName: "bg-fuchsia-50",
        tags: ["HTML", "CSS", "Javascript", "Bootstrap"],
    },
    {
        type: "Fullstack Developer",
        title: "winca",
        link: "https://winca.ir",
        color: "tertiary",
        colorClassName: "bg-tertiary-50",
        tags: [
            "React",
            "Javascript",
            "Typescript",
            "Nextjs",
            "Tailwind",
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
        type: "Frontend Developer",
        title: "vocal",
        link: "https://vocal-co.ir",
        color: "yellow",
        colorClassName: "bg-yellow-50",
        tags: ["HTML", "CSS", "Javascript", "Bootstrap"],
    },
    {
        type: "Frontend Developer",
        title: "monitorTamirat",
        link: "https://monitortamirat.ir",
        color: "orange",
        colorClassName: "bg-orange-50",
        tags: ["HTML", "CSS", "Javascript", "Bootstrap"],
    },
];

