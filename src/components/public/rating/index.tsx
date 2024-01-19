import { twMerge } from "tailwind-merge";

interface Props {
    value: number;
    className?: string;
    activeClassName?: string;
}

const Rating = ({ value, className, activeClassName }: Props) => {
    return (
        <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => {
                return (
                    <div
                        key={i}
                        className={twMerge(
                            "border h-4 w-4 rounded-2xl",
                            className,
                            value > i && activeClassName
                        )}
                    />
                );
            })}
        </div>
    );
};

export default Rating;
