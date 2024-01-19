import SkillsContainer from "@containers/skills";
import { useLang } from "@contexts/lang";
import RootLayout from "@layouts/root";
import Head from "next/head";

const Skills = () => {
    const { phrases } = useLang();

    return (
        <RootLayout>
            <Head>
                <title>
                    {phrases.title} - {phrases.skills}
                </title>
            </Head>

            <SkillsContainer />
        </RootLayout>
    );
};

export default Skills;
