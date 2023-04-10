import Link from "next/link";
import { ReactNode } from "react";
import Routes from "@routes/instance";
import { RoutesName } from "@routes/types";

interface Props {
    routeName: RoutesName;
    query?: any;
    params?: any;
    passHref?: boolean;
    prefetch?: boolean;
    replace?: boolean;
    className?: string;
    children: ReactNode;
}

const AppLink = ({
    routeName,
    query = null,
    params = null,
    passHref = false,
    prefetch = false,
    replace = false,
    children,
    className,
}: Props) => {
    const route = Routes[routeName];

    if (!route) {
        return <div>{children}</div>;
    }

    return (
        <Link
            href={{
                pathname: route,
                query: params
                    ? query
                        ? { ...params, ...query }
                        : params
                    : query,
            }}
            passHref={passHref}
            prefetch={prefetch}
            replace={replace}
            legacyBehavior
        >
            <a className={className}>{children}</a>
        </Link>
    );
};

export default AppLink;

