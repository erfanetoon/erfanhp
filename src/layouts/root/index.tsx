import Header from "@components/inc/header";
import Sidebar from "@components/inc/sidebar";
import { FC, ReactNode } from "react";

interface Props {
    children: ReactNode;
}

const RootLayout: FC<Props> = ({ children }) => {
    return (
        <section className="app-container py-4 sm:py-6 lg:py-8">
            <div className="mb-4 lg:hidden">
                <Sidebar />
            </div>

            <div className="sticky top-3 z-40 mb-5">
                <Header />
            </div>

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="hidden lg:col-span-4 lg:block">
                    <div className="sticky top-6">
                        <Sidebar />
                    </div>
                </div>

                <main className="lg:col-span-8">{children}</main>
            </section>
        </section>
    );
};

export default RootLayout;
