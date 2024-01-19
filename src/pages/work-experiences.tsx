import WorkExperiencesContainer from "@containers/workExperiences";
import { useLang } from "@contexts/lang";
import RootLayout from "@layouts/root";
import Head from "next/head";

const WorkExperiences = () => {
    const { phrases } = useLang();

    return (
        <RootLayout>
            <Head>
                <title>
                    {phrases.title} - {phrases.workExperiences}
                </title>
            </Head>

            <WorkExperiencesContainer />
        </RootLayout>
    );
};

export default WorkExperiences;
