import { useLang } from "@contexts/lang";
import Image from "next/image";

const logos = [
    { src: "/images/logos/react.png", alt: "React" },
    { src: "/images/logos/javascript.png", alt: "JavaScript" },
    { src: "/images/logos/typescript.png", alt: "TypeScript" },
    { src: "/images/logos/nextjs.webp", alt: "Next.js" },
    { src: "/images/logos/nestjs.svg", alt: "NestJS" },
    { src: "/images/logos/mongodb.png", alt: "MongoDB" },
    { src: "/images/logos/vite.svg", alt: "Vite" },
];

const Tools = () => {
    const { phrases } = useLang();

    return (
        <section className="surface rounded-[32px] px-4 py-6 sm:px-8">
            <h2 className="mb-5 text-center font-display text-3xl">{phrases.tools}</h2>
            <ul className="flex flex-wrap items-center justify-center gap-6">
                {logos.map((logo) => (
                    <li
                        key={logo.alt}
                        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 dark:bg-white/95"
                    >
                        <Image
                            src={logo.src}
                            width={48}
                            height={48}
                            alt={logo.alt}
                            className="h-12 w-12 object-contain"
                        />
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Tools;
