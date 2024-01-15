import { useLang } from "@contexts/lang";
import { BsTable } from "react-icons/bs";

const WhatIDo = () => {
    const { phrases } = useLang();

    return (
        <section className="mb-12">
            <h2 className="text-3xl font-bold gap-12 mb-4 tracking-wider">
                {phrases.whatIDo}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <article className="bg-primary-50 dark:bg-gray-800 rounded-xl p-6 flex gap-4">
                    <BsTable className="text-primary-500 text-6xl" />

                    <div>
                        <h3 className="font-bold text-xl mb-2">test</h3>

                        <p className="text-gray-700">test</p>
                    </div>
                </article>

                <article className="bg-secondary-50 dark:bg-gray-800 rounded-xl p-6 flex gap-4">
                    <BsTable className="text-secondary-500 text-6xl" />

                    <div>
                        <h3 className="font-bold text-xl mb-2">test</h3>

                        <p className="text-gray-700">test</p>
                    </div>
                </article>

                <article className="bg-tertiary-50 dark:bg-gray-800 rounded-xl p-6 flex gap-4">
                    <BsTable className="text-tertiary-500 text-6xl" />

                    <div>
                        <h3 className="font-bold text-xl mb-2">test</h3>

                        <p className="text-gray-700">test</p>
                    </div>
                </article>

                <article className="bg-orange-50 dark:bg-gray-800 rounded-xl p-6 flex gap-4">
                    <BsTable className="text-orange-500 text-6xl" />

                    <div>
                        <h3 className="font-bold text-xl mb-2">test</h3>

                        <p className="text-gray-700">test</p>
                    </div>
                </article>

                <article className="bg-cyan-50 dark:bg-gray-800 rounded-xl p-6 flex gap-4">
                    <BsTable className="text-cyan-500 text-6xl" />

                    <div>
                        <h3 className="font-bold text-xl mb-2">test</h3>

                        <p className="text-gray-700">test</p>
                    </div>
                </article>

                <article className="bg-lime-50 dark:bg-gray-800 rounded-xl p-6 flex gap-4">
                    <BsTable className="text-lime-500 text-6xl" />

                    <div>
                        <h3 className="font-bold text-xl mb-2">test</h3>

                        <p className="text-gray-700">test</p>
                    </div>
                </article>
            </div>
        </section>
    );
};

export default WhatIDo;

