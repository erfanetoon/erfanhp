import { FC, ReactNode } from "react";

interface Props {
    children: ReactNode;
}

const RootLayout: FC<Props> = ({ children }) => {
    return (
        <section className="w-screen md:h-screen">
            <div className="h-full w-full p-4 sm:p-8 md:p-0">
                <div className="flex md:items-center md:justify-center h-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto">
                    <div className="flex-1 bg-white shadow-md rounded-md">
                        <div className="grid">
                            <div>fdsafda</div>
                            <div>fdsafdadfsas</div>
                        </div>

                        {children}
                    </div>
                </div>
            </div>
            {children}
        </section>
    );
};

export default RootLayout;
