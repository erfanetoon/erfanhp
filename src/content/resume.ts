import { useRouter } from "next/router";

export type ResumeLink = {
    label: string;
    href: string;
};

export type Experience = {
    company: string;
    role: string;
    type: string;
    duration: string;
    highlights: string[];
    tags: string[];
    links: ResumeLink[];
};

export type Project = {
    slug: string;
    title: string;
    role: string;
    context: string;
    description: string;
    image?: string;
    host?: string;
    tags: string[];
    href?: string;
    privateLabel?: string;
};

export type ResumeCopy = {
    headline: string;
    about: string[];
    skillsLead: string;
    downloadResume: string;
    viewProject: string;
    featured: string;
    featuredLead: string;
    focusTitle: string;
    educationTitle: string;
    languagesTitle: string;
    degree: string;
    school: string;
    studyDuration: string;
    focus: { title: string; text: string }[];
    stats: { value: string; label: string }[];
    languages: { name: string; level: string }[];
    experiences: Experience[];
    projects: Project[];
    skillGroups: { title: string; items: string[] }[];
};

const projectsMeta: Pick<
    Project,
    "slug" | "image" | "host" | "href" | "tags"
>[] = [
    {
        slug: "keestee",
        image: "/images/portfolio/keestee.png",
        host: "keestee.com",
        href: "https://keestee.com",
        tags: ["TypeScript", "React", "Next.js"],
    },
    {
        slug: "avaexpress",
        image: "/images/portfolio/avaexpress.png",
        host: "avaexpress.ir",
        href: "https://avaexpress.ir",
        tags: [
            "Turborepo",
            "Next.js",
            "Zustand",
            "NestJS",
            "Fastify",
            "PostgreSQL",
            "Mikro-ORM",
            "Redis",
        ],
    },
    {
        slug: "abrvand",
        image: "/images/portfolio/abrvand.png",
        host: "abrvand.ir",
        href: "https://abrvand.ir",
        tags: [
            "React",
            "Redux",
            "Material UI",
            "Fastify",
            "Couchbase",
            "Redis",
        ],
    },
    {
        slug: "koja",
        image: "/images/portfolio/koja.png",
        host: "koja.co",
        href: "https://koja.co",
        tags: [
            "React",
            "Next.js",
            "Mantine UI",
            "Tailwind",
            "OpenLayers",
            "PWA",
        ],
    },
    {
        slug: "karan",
        image: "/images/portfolio/karan.png",
        host: "karan.ir",
        href: "https://karan.ir",
        tags: ["React", "Material UI", "Tailwind"],
    },
    {
        slug: "winca",
        image: "/images/portfolio/winca.png",
        host: "winca.ir",
        href: "https://winca.ir",
        tags: ["React", "Next.js", "Tailwind", "NestJS", "MySQL", "TypeORM"],
    },
    {
        slug: "tailwind-ui",
        image: "/images/portfolio/tailwind-ui.png",
        host: "github.com/erfanetoon/react-tailwind-ui",
        href: "https://github.com/erfanetoon/react-tailwind-ui",
        tags: ["React", "TypeScript", "Tailwind", "Floating UI", "npm"],
    },
    {
        slug: "soccer",
        image: "/images/portfolio/soccer.png",
        host: "irpishbini.ir",
        href: "https://irpishbini.ir",
        tags: ["React", "Tailwind", "Ant Design", "NestJS", "MySQL", "TypeORM"],
    },
];

const en: ResumeCopy = {
    headline:
        "I take a product from the data model to the screen, and leave it running.",
    about: [
        "I am Erfan Hosseinpoor, a full-stack developer in Tehran. For more than seven years I have owned production web applications end to end: API design, database modeling, the interface, and the CI/CD that ships them.",
        "I am currently a Senior Full Stack Developer at Rastano, where I refactor and redesign Keestee, build centralized SSO and HR management applications, and own architecture from API design and data modeling to Docker deployment. Previously, I led the technical team at Avaexpress, a logistics platform. The services used NestJS and Fastify on PostgreSQL, Mikro-ORM, and Redis, packaged in a Turborepo with four operational panels in Next.js, React, Zustand, Material UI, and Tailwind. I also designed the company infrastructure on ESXi and pfSense, and put centralized logs on Elasticsearch.",
        "Before that I worked on SmartPath, an OpenStack cloud: Ceph object storage with S3-compatible APIs, a live monitoring dashboard in React and Redux, and five microservices. At Faradid I built Koja, a GPS tracking PWA on OpenLayers and WebSockets for more than 1,000 daily users, and led the frontend of three tracking products. At Karan I kept a job platform with 50,000+ registered users, wrote the resume builder, and moved the app from Next.js 8 to 10. At Aryana I built the LMS frontend and a company site that scored above 90 on Lighthouse.",
        "The languages I write every day are JavaScript and TypeScript. Claude and Cursor are part of that work, from architecture through code. I studied computer engineering at Azad University in Tehran. Persian is my first language, I work in English, and I speak Azerbaijani.",
    ],
    skillsLead:
        "The same groups as on my résumé: languages, frontend, backend, databases, cloud, AI tools, and the day-to-day toolchain.",
    downloadResume: "Download résumé",
    viewProject: "View project",
    featured: "Selected work",
    featuredLead:
        "The products from my résumé. Each preview is a real capture of the site.",
    focusTitle: "How I work",
    educationTitle: "Education",
    languagesTitle: "Languages",
    degree: "B.Sc. Computer Engineering",
    school: "Azad University, Tehran",
    studyDuration: "2018 — 2022",
    focus: [
        {
            title: "Product frontend",
            text: "React and Next.js interfaces that stay fast under real use: maps, PWAs, design systems, and admin panels with Tailwind, Mantine, and Material UI.",
        },
        {
            title: "Backend and APIs",
            text: "NestJS, Fastify, and Node services, from REST and GraphQL to WebSockets, with PostgreSQL, MySQL, Redis, and clear service boundaries.",
        },
        {
            title: "Cloud and delivery",
            text: "OpenStack, Ceph, Docker, and CI/CD, plus AI-assisted development with Claude and Cursor when it shortens the path to a solid design.",
        },
    ],
    stats: [
        { value: "7+", label: "Years shipping production software" },
        {
            value: "Full stack",
            label: "From the API and data model to the interface",
        },
        {
            value: "Product",
            label: "Web apps, services, and cloud in production",
        },
        { value: "JS / TS", label: "The languages I write in every day" },
    ],
    languages: [
        { name: "Persian", level: "Native" },
        { name: "English", level: "Professional working proficiency" },
        { name: "Azerbaijani", level: "Conversational" },
    ],
    experiences: [
        {
            company: "Rastano",
            role: "Senior Full Stack Developer",
            type: "Full-time",
            duration: "Nov 2026 — Present · Full-time · Tehran",
            highlights: [
                "Led the refactor and redesign of the Keestee application, modernizing the codebase with TypeScript, React and Next.js, improving maintainability, performance and the overall user experience.",
                "Designed and built a centralized SSO (single sign-on) login application, giving users secure, unified authentication across multiple internal systems.",
                "Developed a Human Resource Management application covering core HR workflows, with a NestJS/Node.js backend, a React frontend and a well-structured database design.",
                "Owned architecture decisions across the full stack, from API design and data modeling to deployment with Docker.",
            ],
            tags: [
                "Turborepo",
                "Next.js",
                "Shadcn",
                "NestJS",
                "Fastify",
                "PostgreSQL",
                "Prisma",
                "Redis",
            ],
            links: [{ label: "Keestee", href: "https://keestee.com" }],
        },
        {
            company: "Avaexpress",
            role: "Technical Team Lead",
            type: "Full-time",
            duration: "Jun 2026 — Oct 2026 · Full-time · Tehran",
            highlights: [
                "Architected and deployed a logistics platform on Turborepo, with shared packages across backend and frontend.",
                "Designed NestJS and Fastify microservices on PostgreSQL, Mikro-ORM, and Redis for high-throughput operations.",
                "Built four administrative and operational panels with Next.js, React, Zustand, Material UI, and Tailwind CSS.",
                "Designed company infrastructure on ESXi and pfSense, including Git, Nextcloud, and production environments.",
                "Implemented centralized logging with Elasticsearch for real-time monitoring.",
                "Used Claude and Cursor for code generation and architecture, accelerating delivery by about 35–40%.",
            ],
            tags: [
                "Turborepo",
                "Next.js",
                "Zustand",
                "NestJS",
                "Fastify",
                "PostgreSQL",
                "Mikro-ORM",
                "Redis",
                "Elasticsearch",
            ],
            links: [{ label: "Avaexpress", href: "https://avaexpress.ir" }],
        },
        {
            company: "SmartPath",
            role: "Full Stack Developer",
            type: "Full-time and part-time",
            duration:
                "Dec 2025 — Apr 2026 · Full-time  ·  Apr 2023 — Nov 2025 · Part-time · Tehran",
            highlights: [
                "Architected core features for an OpenStack cloud platform using modular microservices to streamline feature delivery.",
                "Integrated Ceph object storage with S3-compatible APIs for enterprise file management.",
                "Built a real-time monitoring dashboard in React and Redux across 10+ infrastructure components.",
                "Designed and deployed 5 microservices, improving scalability and service decoupling.",
            ],
            tags: [
                "React",
                "Redux",
                "Fastify",
                "OpenStack",
                "Ceph",
                "S3",
                "Couchbase",
                "Redis",
            ],
            links: [{ label: "Abrvand", href: "https://abrvand.ir" }],
        },
        {
            company: "Faradid Payesh System",
            role: "Full Stack Developer",
            type: "Full-time",
            duration: "Nov 2022 — Nov 2025 · Tehran",
            highlights: [
                "Built the Koja real-time GPS tracking frontend with React, Mantine UI, and OpenLayers for 1,000+ daily active users.",
                "Integrated OpenLayers with WebSocket location updates and sub-second position refresh.",
                "Led frontend architecture for 3 tracking products, standardizing component libraries and cutting UI development time by 35%.",
                "Collaborated with backend and mobile teams through TypeScript interfaces, reducing integration bugs by about 30%.",
            ],
            tags: [
                "React",
                "Next.js",
                "TypeScript",
                "Mantine",
                "OpenLayers",
                "WebSocket",
                "PWA",
            ],
            links: [{ label: "Koja", href: "https://koja.co" }],
        },
        {
            company: "Karan",
            role: "Frontend Developer",
            type: "Full-time",
            duration: "Feb 2021 — Nov 2022 · Tehran",
            highlights: [
                "Maintained a job-seeker platform with 50,000+ registered users and improved the core UX.",
                "Built a resume builder from scratch with React components, adopted by 1,000+ users within 3 months.",
                "Led the migration from Next.js 8 to 10 with ISR and image optimization, reducing build times by 40%.",
            ],
            tags: [
                "React",
                "Next.js",
                "Material UI",
                "Redux",
                "Tailwind",
                "Storybook",
            ],
            links: [{ label: "Karan", href: "https://karan.ir" }],
        },
        {
            company: "Aryana Design and Develop",
            role: "Frontend Developer",
            type: "Full-time",
            duration: "Sep 2019 — Feb 2021 · Tehran",
            highlights: [
                "Built and maintained LMS frontend components in React, with reusable and accessible UI.",
                "Delivered 20+ responsive pages from Figma with cross-browser compatibility.",
                "Created the company website with React and Next.js, reaching 90+ Lighthouse performance scores.",
            ],
            tags: ["React", "Next.js", "Material UI", "Sass", "Figma"],
            links: [],
        },
    ],
    projects: [
        {
            ...projectsMeta[0],
            title: "Keestee",
            role: "Senior Full Stack Developer",
            context: "Rastano",
            description:
                "Application refactor and redesign at Rastano. I modernized the codebase with TypeScript, React, and Next.js to improve maintainability, performance, and the user experience.",
        },
        {
            ...projectsMeta[1],
            title: "AvaExpress",
            role: "Technical Team Lead",
            context: "Logistics platform",
            description:
                "Logistics platform built on Turborepo, with NestJS and Fastify microservices, PostgreSQL, Redis, and four administrative and operational panels built with Next.js, React, and Zustand.",
        },
        {
            ...projectsMeta[2],
            title: "Abrvand",
            role: "Full Stack Developer",
            context: "SmartPath",
            description:
                "Cloud platform for infrastructure automation. I built the dashboards and high-throughput Fastify APIs, with Redis caching, Couchbase, and Ceph storage behind an S3-compatible API.",
        },
        {
            ...projectsMeta[3],
            title: "Koja",
            role: "Frontend Developer",
            context: "Faradid Payesh",
            description:
                "Real-time GPS tracking and fleet management PWA. Live vehicles and assets, route history, and operational workflows, built with React, Mantine UI, Tailwind, and OpenLayers.",
        },
        {
            ...projectsMeta[4],
            title: "Karan",
            role: "Frontend Developer",
            context: "Job platform",
            description:
                "Job-seeker and employer platform with a resume builder, job listings, and application management. More than 50,000 registered users, and the resume builder reached 1,000 people in its first three months.",
        },
        {
            ...projectsMeta[5],
            title: "Winca",
            role: "Full Stack Developer",
            context: "Product",
            description:
                "Full-stack product I took from the roadmap to release: React and Next.js on the front, NestJS, MySQL, and TypeORM on the back, with JWT authentication and role-based access.",
        },
        {
            ...projectsMeta[6],
            title: "React Tailwind UI",
            role: "Maintainer",
            context: "Open source",
            description:
                "Open-source React component library of accessible, composable UI on Tailwind CSS and Floating UI. Published as @erfanetoon/react-tailwind-ui on npm.",
        },
        {
            ...projectsMeta[7],
            title: "Soccer Prediction",
            role: "Full Stack Developer",
            context: "Freelance",
            description:
                "Real-time soccer prediction product with live match data. React, Tailwind, and Ant Design on the client, NestJS, MySQL, and TypeORM on the API.",
        },
    ],
    skillGroups: [
        {
            title: "Languages",
            items: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
        },
        {
            title: "Frontend",
            items: [
                "React",
                "Next.js",
                "Vite",
                "Angular",
                "Webpack",
                "Sass/Less",
                "Redux Toolkit",
                "Zustand",
                "Shadcn",
                "Bootstrap",
                "Tailwind CSS",
                "Material UI",
                "Mantine UI",
                "Ant Design",
                "OpenLayers",
                "Leaflet",
                "PWA",
                "SEO",
            ],
        },
        {
            title: "Backend",
            items: [
                "Node.js",
                "NestJS",
                "Express",
                "Fastify",
                "REST API",
                "GraphQL",
                "Microservices",
                "WebSocket",
                "Turborepo",
            ],
        },
        {
            title: "Database",
            items: [
                "MySQL",
                "MongoDB",
                "PostgreSQL",
                "Prisma",
                "Couchbase",
                "Redis",
                "TypeORM",
                "Sequelize",
                "Mongoose",
                "Mikro-ORM",
            ],
        },
        {
            title: "DevOps and cloud",
            items: [
                "Docker",
                "CI/CD",
                "Elasticsearch",
                "OpenStack",
                "Apache CloudStack",
                "Ceph",
                "Amazon S3",
                "ESXi",
                "pfSense",
                "Grafana",
                "Lens",
            ],
        },
        {
            title: "AI tools",
            items: [
                "Claude API",
                "Cursor IDE",
                "Code generation",
                "AI-assisted development",
            ],
        },
        {
            title: "Tools",
            items: [
                "Git",
                "Jira",
                "Agile/Scrum",
                "ESLint",
                "Prettier",
                "Biome",
                "Sentry",
            ],
        },
    ],
};

const fa: ResumeCopy = {
    headline:
        "محصول را از مدل داده تا صفحه می‌برم و در محیط واقعی تحویل می‌دهم.",
    about: [
        "عرفان حسین‌پور هستم، توسعه‌دهنده فول‌استک و ساکن تهران. بیشتر از هفت سال است اپلیکیشن وب را از طراحی API و مدل داده تا رابط کاربر و مسیر CI/CD خودم جلو می‌برم.",
        "الان توسعه‌دهنده ارشد فول‌استک در رستانو هستم؛ بازنویسی و بازطراحی کیستی، توسعه ورود یکپارچه SSO و سامانه مدیریت منابع انسانی و تصمیم‌های معماری از طراحی API و مدل داده تا استقرار با Docker را پیش می‌برم. پیش از آن رهبر تیم فنی آوااکسپرس، یک پلتفرم لجستیک، بودم. سرویس‌ها با NestJS و Fastify روی PostgreSQL، Mikro-ORM و Redis نوشته شده‌اند و داخل Turborepo، کنار چهار پنل عملیاتی با Next.js، React، Zustand، Material UI و Tailwind قرار دارند. زیرساخت شرکت را با ESXi و pfSense چیدم و لاگ‌ها را در Elasticsearch متمرکز کردم.",
        "قبل از آن در مسیر هوشمند روی ابر OpenStack کار کردم: ذخیره‌سازی Ceph با API سازگار با S3، داشبورد پایش زنده با React و Redux، و پنج میکروسرویس. در فرادید، «کجا» را ساختم؛ وب‌اپ ردیابی GPS با OpenLayers و WebSocket که روزانه بیش از هزار نفر از آن استفاده می‌کنند. معماری فرانت‌اند سه محصول ردیابی هم با من بود. در کاران پلتفرم کاریابی را با بیش از پنجاه‌هزار کاربر ثبت‌نام‌شده نگه داشتم، رزومه‌ساز را از صفر نوشتم و پروژه را از Next.js ۸ به ۱۰ منتقل کردم. در آریانا کامپوننت‌های سامانه آموزش و سایت شرکت را ساختم؛ امتیاز عملکرد Lighthouse بالای ۹۰ بود.",
        "هر روز با JavaScript و TypeScript کار می‌کنم و Claude و Cursor را از مرحله معماری تا نوشتن کد کنار خودم دارم. مهندسی کامپیوتر را در دانشگاه آزاد تهران خوانده‌ام. فارسی زبان مادری‌ام است، کارم را به انگلیسی پیش می‌برم و ترکی آذربایجانی هم حرف می‌زنم.",
    ],
    skillsLead:
        "همان دسته‌بندی رزومه: زبان‌ها، فرانت‌اند، بک‌اند، پایگاه داده، ابر، ابزارهای هوش مصنوعی و ابزارهای روزمره.",
    downloadResume: "دانلود رزومه",
    viewProject: "دیدن پروژه",
    featured: "نمونه‌کارها",
    featuredLead:
        "همان محصول‌هایی که در رزومه آمده‌اند؛ ردیابی، ابر، کاریابی و ابزار توسعه. تصویر هر کارت، خود سایت است.",
    focusTitle: "چطور کار می‌کنم",
    educationTitle: "تحصیلات",
    languagesTitle: "زبان‌ها",
    degree: "کارشناسی مهندسی کامپیوتر",
    school: "دانشگاه آزاد، تهران",
    studyDuration: "۱۳۹۷ — ۱۴۰۱",
    focus: [
        {
            title: "فرانت‌اند محصول",
            text: "رابط‌های React و Next.js که زیر استفاده واقعی سریع بمانند: نقشه، PWA، دیزاین‌سیستم و پنل مدیریت با Tailwind، Mantine UI و Material UI.",
        },
        {
            title: "بک‌اند و API",
            text: "سرویس‌های NestJS، Fastify و Node، از REST و GraphQL تا WebSocket، با PostgreSQL، MySQL و Redis، و مرز مشخص بین سرویس‌ها.",
        },
        {
            title: "ابر و تحویل",
            text: "OpenStack، Ceph، Docker و CI/CD. Claude و Cursor را هم وقتی مسیر طراحی را کوتاه‌تر و دقیق‌تر می‌کنند به کار می‌گیرم.",
        },
    ],
    stats: [
        { value: "+۷", label: "سال ساخت نرم‌افزار در محیط واقعی" },
        { value: "فول‌استک", label: "از API و مدل داده تا رابط کاربر" },
        { value: "محصول", label: "وب‌اپ، سرویس و ابر در محیط واقعی" },
        { value: "JS / TS", label: "زبان‌هایی که هر روز با آن‌ها می‌نویسم" },
    ],
    languages: [
        { name: "فارسی", level: "زبان مادری" },
        { name: "انگلیسی", level: "در حد کار حرفه‌ای" },
        { name: "ترکی آذربایجانی", level: "در حد مکالمه" },
    ],
    experiences: [
        {
            company: "رستانو",
            role: "توسعه‌دهنده ارشد فول‌استک",
            type: "تمام وقت",
            duration: "آبان ۱۴۰۵ — اکنون · تمام‌وقت · تهران",
            highlights: [
                "رهبری بازنویسی و طراحی مجدد اپلیکیشن Keestee و نوسازی کدبیس با TypeScript، React و Next.js، با هدف بهبود قابلیت نگهداری، عملکرد و تجربه کاربری.",
                "طراحی و توسعه اپلیکیشن مرکزی ورود یکپارچه (SSO) برای فراهم‌کردن احراز هویت امن و یکپارچه کاربران در سامانه‌های داخلی سازمان.",
                "توسعه اپلیکیشن مدیریت منابع انسانی با پوشش فرایندهای اصلی HR، شامل بک‌اند NestJS/Node.js، فرانت‌اند React و طراحی پایگاه داده اصولی.",
                "مسئولیت تصمیم‌های معماری در کل پشته نرم‌افزاری، از طراحی API و مدل‌سازی داده تا استقرار با Docker.",
            ],
            tags: [
                "Turborepo",
                "Next.js",
                "Shadcn",
                "NestJS",
                "Fastify",
                "PostgreSQL",
                "Prisma",
                "Redis",
            ],
            links: [{ label: "کیستی", href: "https://keestee.com" }],
        },
        {
            company: "آوااکسپرس",
            role: "رهبر تیم فنی",
            type: "تمام‌وقت",
            duration: "خرداد ۱۴۰۵ — مهر ۱۴۰۵ · تمام‌وقت · تهران",
            highlights: [
                "پلتفرم لجستیک را روی Turborepo بالا آوردم، با پکیج‌های مشترک بین بک‌اند و فرانت‌اند.",
                "میکروسرویس‌های NestJS و Fastify را با PostgreSQL، Mikro-ORM و Redis برای کار پرترافیک طراحی کردم.",
                "چهار پنل مدیریتی و عملیاتی را با Next.js، React، Zustand، Material UI و Tailwind CSS ساختم.",
                "زیرساخت شرکت را با ESXi و pfSense چیدم؛ شامل Git، Nextcloud و محیط پروداکشن.",
                "لاگ متمرکز را به Elasticsearch وصل کردم تا پایش لحظه‌ای ممکن شود.",
                "برای تولید کد و طراحی معماری از Claude و Cursor استفاده کردم و سرعت تحویل حدود ۳۵ تا ۴۰ درصد بالا رفت.",
            ],
            tags: [
                "Turborepo",
                "Next.js",
                "Zustand",
                "NestJS",
                "Fastify",
                "PostgreSQL",
                "Mikro-ORM",
                "Redis",
                "Elasticsearch",
            ],
            links: [{ label: "آوا اکسپرس", href: "https://avaexpress.ir" }],
        },
        {
            company: "مسیر هوشمند",
            role: "توسعه‌دهنده فول‌استک",
            type: "تمام‌وقت و پاره‌وقت",
            duration:
                "آذر ۱۴۰۴ تا فروردین ۱۴۰۵، تمام‌وقت · فروردین ۱۴۰۲ تا آبان ۱۴۰۴، پاره‌وقت · تهران",
            highlights: [
                "قابلیت‌های اصلی پلتفرم ابری مبتنی بر OpenStack را با میکروسرویس‌های ماژولار طراحی کردم تا تحویل قابلیت‌ها روان‌تر شود.",
                "ذخیره‌سازی Ceph را با API سازگار با S3 وصل کردم تا مدیریت فایل برای مشتری سازمانی ممکن شود.",
                "داشبورد پایش زنده را با React و Redux ساختم؛ دید روی بیش از ده جزء زیرساخت.",
                "پنج میکروسرویس را طراحی و مستقر کردم تا مقیاس و جداسازی سرویس‌ها بهتر شود.",
            ],
            tags: [
                "React",
                "Redux",
                "Fastify",
                "OpenStack",
                "Ceph",
                "S3",
                "Couchbase",
                "Redis",
            ],
            links: [{ label: "ابروند", href: "https://abrvand.ir" }],
        },
        {
            company: "فرادید پایش سیستم",
            role: "توسعه‌دهنده فول‌استک",
            type: "تمام‌وقت",
            duration: "آبان ۱۴۰۱ تا آبان ۱۴۰۴ · تهران",
            highlights: [
                "فرانت‌اند ردیابی لحظه‌ای کجا را با React، Mantine UI و OpenLayers ساختم؛ بیش از هزار کاربر فعال در روز.",
                "نقشه OpenLayers را به موقعیت WebSocket وصل کردم تا مکان در کمتر از یک ثانیه تازه شود.",
                "معماری فرانت‌اند سه محصول ردیابی را جلو بردم، کتابخانه کامپوننت را یکدست کردم و زمان ساخت UI را حدود ۳۵ درصد کم کردم.",
                "با تیم‌های بک‌اند و موبایل روی اینترفیس‌های TypeScript کار کردم و باگ‌های اتصال سیستم‌ها حدود ۳۰ درصد کمتر شد.",
            ],
            tags: [
                "React",
                "Next.js",
                "TypeScript",
                "Mantine",
                "OpenLayers",
                "WebSocket",
                "PWA",
            ],
            links: [{ label: "کجا", href: "https://koja.co" }],
        },
        {
            company: "کاران",
            role: "توسعه‌دهنده فرانت‌اند",
            type: "تمام‌وقت",
            duration: "بهمن ۱۳۹۹ تا آبان ۱۴۰۱ · تهران",
            highlights: [
                "پلتفرم کاریابی را با بیش از پنجاه‌هزار کاربر ثبت‌نام‌شده نگه داشتم و تجربه اصلی محصول را بهتر کردم.",
                "رزومه‌ساز را از صفر و با کامپوننت‌های React ساختم؛ در سه ماه اول بیش از هزار نفر از آن استفاده کردند.",
                "مهاجرت از Next.js ۸ به ۱۰ را انجام دادم، با ISR و بهینه‌سازی تصویر، و زمان بیلد حدود ۴۰ درصد کم شد.",
            ],
            tags: [
                "React",
                "Next.js",
                "Material UI",
                "Redux",
                "Tailwind",
                "Storybook",
            ],
            links: [{ label: "کاران", href: "https://karan.ir" }],
        },
        {
            company: "طراحی و توسعه آریانا",
            role: "توسعه‌دهنده فرانت‌اند",
            type: "تمام‌وقت",
            duration: "شهریور ۱۳۹۸ تا بهمن ۱۳۹۹ · تهران",
            highlights: [
                "کامپوننت‌های فرانت‌اند سامانه آموزش را با React ساختم و نگه داشتم؛ قابل استفاده دوباره و در دسترس.",
                "بیش از بیست صفحه واکنش‌گرا را از طرح Figma تحویل دادم، با سازگاری بین مرورگرها.",
                "سایت شرکت را با React و Next.js ساختم و امتیاز عملکرد Lighthouse بالای ۹۰ شد.",
            ],
            tags: ["React", "Next.js", "Material UI", "Sass", "Figma"],
            links: [],
        },
    ],
    projects: [
        {
            ...projectsMeta[0],
            title: "کیستی",
            role: "توسعه‌دهنده ارشد فول‌استک",
            context: "رستانو",
            description:
                "بازنویسی و بازطراحی اپلیکیشن کیستی در رستانو. کدبیس را با TypeScript، React و Next.js به‌روز کردم تا نگهداری، عملکرد و تجربه کاربری بهبود پیدا کند.",
        },
        {
            ...projectsMeta[1],
            title: "آوا اکسپرس",
            role: "رهبر تیم فنی",
            context: "پلتفرم لجستیک",
            description:
                "پلتفرم لجستیک بر پایه Turborepo، با میکروسرویس‌های NestJS و Fastify، پایگاه داده PostgreSQL، کش Redis و چهار پنل مدیریتی و عملیاتی با Next.js، React و Zustand.",
        },
        {
            ...projectsMeta[2],
            title: "ابروند",
            role: "توسعه‌دهنده فول‌استک",
            context: "مسیر هوشمند",
            description:
                "پلتفرم ابری برای خودکار کردن زیرساخت. داشبوردها و APIهای Fastify با کش Redis و Couchbase را ساختم؛ ذخیره‌سازی Ceph پشت API سازگار با S3 است.",
        },
        {
            ...projectsMeta[3],
            title: "کجا",
            role: "توسعه‌دهنده فرانت‌اند",
            context: "فرادید پایش",
            description:
                "وب‌اپ ردیابی GPS و مدیریت ناوگان. خودرو و دارایی را زنده نشان می‌دهد، تاریخچه مسیر دارد و گردش کار عملیاتی را با React، Mantine UI، Tailwind و OpenLayers پوشش می‌دهد.",
        },
        {
            ...projectsMeta[4],
            title: "کاران",
            role: "توسعه‌دهنده فرانت‌اند",
            context: "پلتفرم کاریابی",
            description:
                "پلتفرم کارجو و کارفرما با رزومه‌ساز، فهرست آگهی و مدیریت درخواست. بیش از پنجاه‌هزار کاربر ثبت‌نام‌شده دارد و رزومه‌ساز در سه ماه اول به بیش از هزار نفر رسید.",
        },
        {
            ...projectsMeta[5],
            title: "وینکا",
            role: "توسعه‌دهنده فول‌استک",
            context: "محصول",
            description:
                "محصولی که از نقشه راه تا انتشار با من بود. فرانت با React و Next.js، بک‌اند با NestJS و MySQL و TypeORM، به همراه ورود با JWT و دسترسی بر اساس نقش.",
        },
        {
            ...projectsMeta[6],
            title: "React Tailwind UI",
            role: "نگهدارنده",
            context: "متن‌باز",
            description:
                "کتابخانه متن‌باز کامپوننت React؛ قطعات در دسترس و قابل ترکیب روی Tailwind CSS و Floating UI. روی npm با نام @erfanetoon/react-tailwind-ui منتشر شده است.",
        },
        {
            ...projectsMeta[7],
            title: "پیش‌بینی فوتبال",
            role: "توسعه‌دهنده فول‌استک",
            context: "فریلنسر",
            description:
                "محصول پیش‌بینی فوتبال با داده زنده مسابقه. سمت کاربر React، Tailwind و Ant Design است و API با NestJS، MySQL و TypeORM نوشته شده.",
        },
    ],
    skillGroups: [
        { title: "زبان‌ها و پایه", items: en.skillGroups[0].items },
        { title: "فرانت‌اند", items: en.skillGroups[1].items },
        { title: "بک‌اند", items: en.skillGroups[2].items },
        { title: "پایگاه داده", items: en.skillGroups[3].items },
        { title: "زیرساخت و DevOps", items: en.skillGroups[4].items },
        { title: "ابزارهای هوش مصنوعی", items: en.skillGroups[5].items },
        { title: "ابزارها", items: en.skillGroups[6].items },
    ],
};

export const useResume = () => {
    const { locale } = useRouter();
    return locale === "fa" ? fa : en;
};
