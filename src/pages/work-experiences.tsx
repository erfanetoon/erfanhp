import WorkExperiencesContainer from "@containers/workExperiences";
import RootLayout from "@layouts/root";
import Head from "next/head";

const WorkExperiences = () => {
    return (
        <RootLayout>
            <Head>
                <title>Erfan Hosseinpoor - Work Experiences</title>
            </Head>

            <WorkExperiencesContainer />
        </RootLayout>
    );
};

export default WorkExperiences;

