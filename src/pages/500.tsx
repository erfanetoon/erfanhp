import { useLang } from "@contexts/lang";

const ServerError = () => {
    const { phrases } = useLang();

    return (
        <div className="app-container py-8">
            <div className="bg-white shadow-md rounded py-12 px-6">
                <h3 className="font-bold text-xl mb-2">
                    {phrases["500.title"]}
                </h3>

                <p className="text-gray-700">{phrases["500.description"]}</p>
            </div>
        </div>
    );
};

export default ServerError;
