import { ContactInfo } from "@constants/global";
import { useResume } from "../../../content/resume";
import { useLang } from "@contexts/lang";
import { HiOutlineDownload } from "react-icons/hi";

const Contact = () => {
    const { phrases } = useLang();
    const copy = useResume();

    const rows = [
        {
            label: phrases.emailText,
            value: ContactInfo.email,
            href: "mailto:" + ContactInfo.email,
        },
        {
            label: phrases.phoneText,
            value: ContactInfo.phone,
            href: "tel:" + ContactInfo.phone,
        },
        {
            label: phrases.locationText,
            value: phrases.location,
        },
        {
            label: phrases.ageText,
            value: phrases.age,
        },
    ];

    return (
        <div className="mt-6">
            <dl className="divide-y divide-black/5 rounded-3xl bg-black/[0.03] dark:divide-white/10 dark:bg-white/[0.04]">
                {rows.map((row) => (
                    <div
                        key={row.label}
                        className="flex items-center justify-between gap-4 px-4 py-3"
                    >
                        <dt className="text-xs uppercase tracking-[0.14em] text-ink/45 dark:text-white/45">
                            {row.label}
                        </dt>
                        <dd className="truncate text-sm font-medium">
                            {row.href ? (
                                <a
                                    href={row.href}
                                    className="hover:text-copper-500"
                                    dir="ltr"
                                >
                                    {row.value}
                                </a>
                            ) : (
                                row.value
                            )}
                        </dd>
                    </div>
                ))}
            </dl>

            <a
                href="/erfan-hosseinpoor-resume.pdf"
                download
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-paper transition hover:bg-copper-700 dark:bg-[#f6f1e8] dark:text-ink dark:hover:bg-copper-300"
            >
                <HiOutlineDownload className="text-lg" />
                {copy.downloadResume}
            </a>
        </div>
    );
};

export default Contact;
