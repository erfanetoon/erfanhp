import { useLang } from "@contexts/lang";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

const Tools = () => {
    const { phrases } = useLang();

    return (
        <section className="bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-6 w-full">
            <h2 className="text-center text-3xl font-bold gap-12 mb-4 tracking-wider">
                {phrases.tools}
            </h2>

            <div>
                <Swiper
                    spaceBetween={50}
                    slidesPerView={3}
                    breakpoints={{
                        480: {
                            slidesPerView: 4,
                        },
                        640: {
                            slidesPerView: 5,
                        },
                        768: {
                            slidesPerView: 6,
                        },
                        1024: {
                            slidesPerView: 7,
                        },
                    }}
                >
                    <SwiperSlide>
                        <div>
                            <Image
                                src="/images/logos/react.png"
                                width={82}
                                height={82}
                                alt="react"
                                className="mx-auto"
                            />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div>
                            <Image
                                src="/images/logos/javascript.png"
                                width={82}
                                height={82}
                                alt="javascript"
                                className="mx-auto"
                            />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div>
                            <Image
                                src="/images/logos/typescript.png"
                                width={82}
                                height={82}
                                alt="typescript"
                                className="mx-auto"
                            />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div>
                            <Image
                                src="/images/logos/nextjs.webp"
                                width={82}
                                height={82}
                                alt="nextjs"
                                className="mx-auto"
                            />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div>
                            <Image
                                src="/images/logos/nestjs.svg"
                                width={82}
                                height={82}
                                alt="nestjs"
                                className="mx-auto"
                            />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div>
                            <Image
                                src="/images/logos/mongodb.png"
                                width={82}
                                height={82}
                                alt="mongodb"
                                className="mx-auto"
                            />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div>
                            <Image
                                src="/images/logos/vite.svg"
                                width={82}
                                height={82}
                                alt="vite"
                                className="mx-auto"
                            />
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    );
};

export default Tools;
