import type { AppContext, AppProps } from "next/app";
import ContextsProvider from "../contexts";
import { TLangs } from "../utilities/lang/types";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "@styles/app.scss";

interface Props {
    defaultLocale: TLangs;
}

const App = ({ Component, pageProps, defaultLocale }: AppProps & Props) => {
    return (
        <ContextsProvider defaultLocale={defaultLocale}>
            <ToastContainer
                position="bottom-left"
                autoClose={4000}
                hideProgressBar
                newestOnTop
                closeOnClick
                rtl
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
            <Component {...pageProps} />
        </ContextsProvider>
    );
};

App.getInitialProps = async (context: AppContext) => {
    const { router } = context;

    return { defaultLocale: router.locale };
};

export default App;
