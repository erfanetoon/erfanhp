import HomeContainer from "@containers/home";
import RootLayout from "@layouts/root";
import Head from "next/head";

const Home = () => {
    return (
        <RootLayout>
            <Head>
                <title>Erfan Hosseinpoor - Frontend Developer</title>
            </Head>

            <HomeContainer />
        </RootLayout>
    );
};

export default Home;

