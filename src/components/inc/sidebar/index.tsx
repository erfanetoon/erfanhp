import Image from "next/image";
import Intro from "./intro";
import Contact from "./contact";

const Sidebar = () => {
    return (
        <aside className="bg-white dark:bg-gray-700 rounded-3xl p-8 relative mt-32">
            <div className="absolute -top-32 start-0 w-full">
                <Image
                    alt="Erfan Hosseinpoor - عرفان حسین پور"
                    fill
                    className="!relative rounded-3xl overflow-hidden !h-64 !w-64 mx-auto"
                    src="/images/erfan-hosseinpoor.jpg"
                />
            </div>

            <section className="text-center mb-6 mt-32">
                <Intro />
            </section>

            <Contact />
        </aside>
    );
};

export default Sidebar;

