import { FC, ReactNode } from "react";

interface Props {
    children: ReactNode;
}

const LeftToRightLayout: FC<Props> = ({ children }) => {
    return (
        <div className="ltr" dir="ltr">
            {children}
            <style jsx global>{`
                body,
                html {
                    margin: 0;
                    padding: 0;
                    background-color: #fdfdfd;
                    direction: ltr;
                    text-align: left;
                    font-family: OpenSans, IRANSans, Arial, sans-serif !important;
                }

                body {
                    overflow-x: hidden;
                }

                *,
                select,
                option {
                    font-family: OpenSans, IRANSans, Arial, sans-serif !important;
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
                    font-family: OpenSans, IRANSansFaNum, Arial, sans-serif !important;
                }
            `}</style>
        </div>
    );
};

export default LeftToRightLayout;
