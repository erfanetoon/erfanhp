import { ContactInfo } from "@constants/global";
import { useLang } from "@contexts/lang";
import {
    BsCalendar,
    BsEnvelopeCheck,
    BsMap,
    BsTelephone,
} from "react-icons/bs";

const Contact = () => {
    const { phrases } = useLang();

    return (
        <address className="bg-gray-100 dark:bg-gray-800 p-4 rounded-3xl not-italic">
            <section className="flex items-center">
                <div className="w-11 h-11 rounded-2xl bg-white dark:bg-gray-700 p-2 inline-flex items-center justify-center ml-2 shadow-lg">
                    <BsTelephone className="text-2xl text-rose-500" />
                </div>

                <div>
                    <p className="text-gray-500 dark:text-gray-300 text-sm mb-0.5">
                        {phrases.phoneText}
                    </p>

                    <p className="rtl:font-numeric-fa rtl:direction-ltr font-medium dark:text-white">
                        <a
                            href={"tel:" + ContactInfo.phone}
                            className="block hover:text-rose-500 transition-all duration-300 tracking-wider"
                        >
                            {ContactInfo.phone}
                        </a>
                    </p>
                </div>
            </section>

            <div className="h-0.5 bg-white rounded-full my-4" />

            <section className="flex items-center">
                <div className="w-11 h-11 rounded-2xl bg-white dark:bg-gray-700 p-2 inline-flex items-center justify-center ml-2 shadow-lg">
                    <BsEnvelopeCheck className="text-2xl text-rose-500" />
                </div>

                <div className="flex-1 truncate">
                    <p className="text-gray-500 dark:text-gray-300 text-sm mb-0.5">
                        {phrases.emailText}
                    </p>

                    <p className="font-medium rtl:direction-ltr inline-flex dark:text-white">
                        <a
                            href={"mailto:" + ContactInfo.email}
                            className="block hover:text-rose-500 transition-all duration-300"
                        >
                            {ContactInfo.email}
                        </a>
                    </p>
                </div>
            </section>

            <div className="h-0.5 bg-white rounded-full my-4" />

            <section className="flex items-center">
                <div className="w-11 h-11 rounded-2xl bg-white dark:bg-gray-700 p-2 inline-flex items-center justify-center ml-2 shadow-lg">
                    <BsMap className="text-2xl text-rose-500" />
                </div>

                <div>
                    <p className="text-gray-500 dark:text-gray-300 text-sm mb-0.5">
                        {phrases.locationText}
                    </p>

                    <p className="rtl:font-numeric-fa rtl:direction-ltr font-medium dark:text-white transition-all duration-300">
                        {phrases.location}
                    </p>
                </div>
            </section>

            <div className="h-0.5 bg-white rounded-full my-4" />

            <section className="flex items-center">
                <div className="w-11 h-11 rounded-2xl bg-white dark:bg-gray-700 p-2 inline-flex items-center justify-center ml-2 shadow-lg">
                    <BsCalendar className="text-2xl text-rose-500" />
                </div>

                <div>
                    <p className="text-gray-500 dark:text-gray-300 text-sm mb-0.5">
                        {phrases.ageText}
                    </p>

                    <p className="rtl:font-numeric-fa font-medium dark:text-white transition-all duration-300">
                        {phrases.age}
                    </p>
                </div>
            </section>
        </address>
    );
};

export default Contact;

