import FloatInfo from "@components/inc/floatInfo";
import Header from "@components/inc/header";
import Sidebar from "@components/inc/sidebar";
import { useDark } from "@contexts/dark";
import { IconButton } from "@erfanetoon/react-tailwind-ui";
import { FC, ReactNode } from "react";
import { BsSun } from "react-icons/bs";

interface Props {
    children: ReactNode;
}

const RootLayout: FC<Props> = ({ children }) => {
    const { handleChange } = useDark();

    return (
        <section className="app-container py-4">
            <section className="grid lg:grid-cols-12 gap-6">
                <section className="lg:hidden">
                    <FloatInfo />
                </section>

                <div className="lg:col-span-4 hidden lg:block">
                    <Sidebar />

                    <div
                        className="h-12 w-12 rounded-full dark:bg-gray-600 bg-white dark:shadow-gray-700 shadow-xl flex items-center justify-center cursor-pointer mt-4"
                        onClick={handleChange}
                    >
                        <BsSun className="text-2xl dark:text-white" />
                    </div>
                </div>

                <div className="lg:col-span-8">
                    <div className="mb-4">
                        <Header />
                    </div>

                    <main>{children}</main>
                </div>
            </section>
        </section>
    );
};

export default RootLayout;

