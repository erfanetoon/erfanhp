import SkillsContainer from "@containers/skills";
import RootLayout from "@layouts/root";
import Head from "next/head";

const Skills = () => {
    return (
        <RootLayout>
            <Head>
                <title>Erfan Hosseinpoor - Skills</title>
            </Head>

            <SkillsContainer />
        </RootLayout>
    );
};

export default Skills;

