import Header from "@components/inc/header";
import Sidebar from "@components/inc/sidebar";
import { FC, ReactNode } from "react";

interface Props {
    children: ReactNode;
}

const RootLayout: FC<Props> = ({ children }) => {
    return (
        <section className="min-h-screen md:w-screen md:h-screen">
            <div className="h-full w-full p-4 sm:p-8 md:p-0">
                <div className="flex md:items-center md:justify-center h-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto">
                    <div className="flex-1">
                        <section className="hidden sm:flex items-stretch">
                            <div className="mr-auto w-full md:w-max bg-white rounded-t-3xl px-8 py-2">
                                <Header />
                            </div>
                        </section>
                        <main className="bg-white shadow-sm rounded-3xl sm:rounded-tl-none sm:rounded-tr-none md:rounded-tr-3xl md:rounded-tl-none overflow-hidden">
                            <div className="grid gap-2 grid-cols-12">
                                <div className="col-span-12 md:col-span-4 xl:col-span-3">
                                    <Sidebar />
                                </div>
                                <div className="col-span-12 md:col-span-8 xl:col-span-9">
                                    fdsafdadfsas
                                </div>
                            </div>
                        </main>

                        {children}
                    </div>
                </div>
            </div>
            {children}
        </section>
    );
};

export default RootLayout;
