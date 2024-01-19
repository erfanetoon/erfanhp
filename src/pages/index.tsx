import HomeContainer from "@containers/home";
import { useLang } from "@contexts/lang";
import RootLayout from "@layouts/root";
import Head from "next/head";

const Home = () => {
    const { phrases } = useLang();

    return (
        <RootLayout>
            <Head>
                <title>
                    {phrases.title} - {phrases.myJobTitle}
                </title>
            </Head>

            <HomeContainer />
        </RootLayout>
    );
};

export default Home;
