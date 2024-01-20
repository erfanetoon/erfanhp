import { useLang } from "@contexts/lang";
import { BsBack, BsFront, BsTable } from "react-icons/bs";

const WhatIDo = () => {
    const { phrases } = useLang();

    return (
        <section className="mb-12">
            <h2 className="text-3xl font-bold gap-12 mb-4 tracking-wider">
                {phrases.whatIDo}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <article className="bg-primary-50 dark:bg-gray-800 rounded-2xl p-6 flex gap-4">
                    <BsFront className="text-primary-500 text-6xl min-w-max" />

                    <div>
                        <h3 className="font-bold text-xl mb-2">
                            {phrases["whatIDo.item1.title"]}
                        </h3>

                        <p className="text-gray-700 dark:text-white">
                            {phrases["whatIDo.item1.description"]}
                        </p>
                    </div>
                </article>

                <article className="bg-secondary-50 dark:bg-gray-800 rounded-2xl p-6 flex gap-4">
                    <BsBack className="text-secondary-500 text-6xl min-w-max" />

                    <div>
                        <h3 className="font-bold text-xl mb-2">
                            {phrases["whatIDo.item2.title"]}
                        </h3>

                        <p className="text-gray-700 dark:text-white">
                            {phrases["whatIDo.item2.description"]}
                        </p>
                    </div>
                </article>
            </div>
        </section>
    );
};

export default WhatIDo;

