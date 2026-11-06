import NextApp from "next/app";
import { ThemeProvider } from "@erfanetoon/react-tailwind-ui";
import { ToastContainer } from "react-toastify";
import Provider from "@contexts/provider";
import type { AppContext, AppProps } from "next/app";
import Backdrop from "@components/public/backdrop";
import RouteChange from "@components/public/routeChange";
import Script from "next/script";
import "swiper/scss";
import "swiper/scss/navigation";
import "swiper/scss/pagination";
import "react-toastify/scss/main.scss";
import "@styles/app.scss";

interface State {
    loading: boolean;
    routeChangeLoading: boolean;
}

interface Props {
    locale: TLangs;
}

class App extends NextApp<Props, {}, State> {
    constructor(props: AppProps & Props) {
        super(props);
        this.state = {
            loading: true,
            routeChangeLoading: false,
        };
    }

    static async getInitialProps({ ctx: { locale } }: AppContext) {
        return { locale, pageProps: {} };
    }

    handleStart = () => {
        this.setState({ routeChangeLoading: true });
    };

    handleStop = () => {
        this.setState({ routeChangeLoading: false });
    };

    componentDidMount(): void {
        setTimeout(() => {
            this.setState({ loading: false });
        }, 400);

        this.props.router.events.on("routeChangeStart", this.handleStart);
        this.props.router.events.on("routeChangeComplete", this.handleStop);
        this.props.router.events.on("routeChangeError", this.handleStop);
    }

    componentWillUnmount(): void {
        this.props.router.events.off("routeChangeStart", this.handleStart);
        this.props.router.events.off("routeChangeComplete", this.handleStop);
        this.props.router.events.off("routeChangeError", this.handleStop);
    }

    render() {
        const { Component, pageProps, router } = this.props;
        const locale = (router.locale === "fa" ? "fa" : "en") as TLangs;
        const { loading, routeChangeLoading } = this.state;

        return (
            <>
                <Script
                    strategy="afterInteractive"
                    src={`https://www.googletagmanager.com/gtag/js?id=G-PVWYNS3ZJJ`}
                />

                <Script
                    id="gtag-init"
                    strategy="afterInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            gtag('config', 'G-PVWYNS3ZJJ', {
                            page_path: window.location.pathname,
                            });
                        `,
                    }}
                />

                <ThemeProvider
                    global={{
                        direction: locale === "en" ? "ltr" : "rtl",
                        borderRadius: "rounded-2xl",
                    }}
                >
                    <Provider>
                        <Backdrop loading={loading} />

                        <RouteChange loading={routeChangeLoading} />

                        <ToastContainer
                            position="bottom-left"
                            autoClose={4000}
                            theme="colored"
                            className="custom-toast"
                            rtl
                            hideProgressBar
                            newestOnTop
                            closeOnClick
                            pauseOnFocusLoss
                            draggable
                            pauseOnHover
                        />

                        <Component {...pageProps} />
                    </Provider>
                </ThemeProvider>
            </>
        );
    }
}

export default App;
