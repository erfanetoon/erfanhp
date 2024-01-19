import { useLang } from "@contexts/lang";
import { Button } from "@erfanetoon/react-tailwind-ui";
import Link from "next/link";

const NotFound = () => {
    const { phrases } = useLang();

    return (
        <div className="app-container py-8">
            <div className="bg-white shadow-sm rounded py-12 px-6 text-center">
                <h3 className="font-bold text-xl mb-2">
                    {phrases["404.title"]}
                </h3>

                <p className="text-gray-700 mb-8">
                    {phrases["404.description"]}
                </p>

                <div className="text-center">
                    <Link href="/">
                        <Button>{phrases["404.backToHome"]}</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
