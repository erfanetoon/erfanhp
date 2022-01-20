import { FC, ReactNode } from "react";

interface Props {
    children: ReactNode;
}

const RightToLeftLayout: FC<Props> = ({ children }) => {
    return (
        <div className="rtl" dir="rtl">
            {children}
            <style jsx global>{`
                body,
                html {
                    margin: 0;
                    padding: 0;
                    background-color: #fdfdfd;
                    direction: rtl;
                    text-align: right;
                    font-family: IRANSans, Arial, sans-serif !important;
                }

                body {
                    overflow-x: hidden;
                }

                *,
                select,
                option {
                    font-family: IRANSans, Arial, sans-serif !important;
                }

                select,
                input,
                textarea {
                    outline: none !important;
                }

                button {
                    outline: none !important;
                }

                .font-numeric {
                    font-family: IRANSansFaNum, IRANSans, Arial, sans-serif !important;
                }
            `}</style>
        </div>
    );
};

export default RightToLeftLayout;
