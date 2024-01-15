import AboutMe from "./aboutMe";
import Tools from "./tools";
import WhatIDo from "./whatIDo";

const HomeContainer = () => {
    return (
        <section className="bg-white dark:bg-gray-700 dark:text-white p-8 rounded-xl">
            <AboutMe />

            <WhatIDo />

            <Tools />
        </section>
    );
};

export default HomeContainer;

