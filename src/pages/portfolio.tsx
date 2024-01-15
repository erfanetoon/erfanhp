import PortfoliContainer from "@containers/portfolio";
import RootLayout from "@layouts/root";
import Head from "next/head";

const Portfolio = () => {
    return (
        <RootLayout>
            <Head>
                <title>Erfan Hosseinpoor - Portfolio</title>
            </Head>

            <PortfoliContainer />
        </RootLayout>
    );
};

export default Portfolio;

