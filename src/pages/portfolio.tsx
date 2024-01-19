import PortfoliContainer from "@containers/portfolio";
import { useLang } from "@contexts/lang";
import RootLayout from "@layouts/root";
import Head from "next/head";

const Portfolio = () => {
    const { phrases } = useLang();

    return (
        <RootLayout>
            <Head>
                <title>
                    {phrases.title} - {phrases.portfolio}
                </title>
            </Head>

            <PortfoliContainer />
        </RootLayout>
    );
};

export default Portfolio;
