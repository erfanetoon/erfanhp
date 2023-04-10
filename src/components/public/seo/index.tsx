import { FC, ReactNode } from "react";
import Translate from "@utilities/lang";
import Head from "next/head";

interface Props {
    children?: ReactNode;
    title: string;
    description: string;
    keywords: string;
    noIndex?: boolean;
    withoutMainTitle?: boolean;
    canonical?: string; // Without base url
    og?: {
        title: string;
        description: string;
        type: string;
        url: string; // Without base url
        image?: string;
    };
    twitter?: {
        title: string;
        description: string;
        image?: string;
    };
}

const SEO: FC<Props> = ({
    children,
    withoutMainTitle = false,
    title,
    description,
    keywords,
    noIndex = false,
    canonical = null,
    og = null,
    twitter = null,
}) => {
    const titleText =
        (!withoutMainTitle ? Translate<"meta">("globalTitle") + " - " : "") +
        title;

    return (
        <Head>
            <title>{titleText}</title>

            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />

            {/* No Index Page */}
            {noIndex && <meta name="robots" content="noindex" />}

            {/* Canonical Link */}
            {canonical && (
                <link rel="canonical" href={"https://winca.ir" + canonical} />
            )}

            {/* Public Organization Card Details */}
            {og && (
                <>
                    <meta property="og:title" content={og.title} />
                    <meta property="og:type" content={og.type} />
                    <meta property="og:url" content={"base url" + og.url} />
                    <meta
                        property="og:image"
                        content={og.image ?? "/images/logo.png"}
                    />
                    <meta property="og:description" content={og.description} />
                    <meta property="og:site_name" content="Bookado" />
                </>
            )}

            {/* Twitter Card Details */}
            {twitter && (
                <>
                    <meta name="twitter:card" content="summary_large_image" />
                    <meta name="twitter:site" content="@publisher_handle" />
                    <meta name="twitter:creator" content="@author_handle" />
                    <meta name="twitter:title" content={twitter.title} />
                    <meta
                        name="twitter:description"
                        content={twitter.description}
                    />
                    <meta
                        name="twitter:image"
                        content={twitter.image ?? "/images/logo.png"}
                    />
                </>
            )}

            {children ?? null}
        </Head>
    );
};

export default SEO;

