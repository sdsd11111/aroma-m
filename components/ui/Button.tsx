import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, children, variant = "primary", size = "md", isLoading, ...props }, ref) => {
        return (
            <button
                ref={ref}
                disabled={isLoading || props.disabled}
                className={cn(
                    "inline-flex items-center justify-center rounded-full font-semibold tracking-widest uppercase transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-aroma-leaf focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
                    {
                        "bg-aroma-coffee text-white hover:bg-aroma-coffee/90 hover:shadow-lg hover:-translate-y-1":
                            variant === "primary",
                        "border-2 border-aroma-coffee text-aroma-coffee hover:bg-aroma-coffee hover:text-white":
                            variant === "outline",
                        "bg-transparent text-aroma-coffee hover:bg-aroma-coffee/10":
                            variant === "ghost",
                        "px-6 py-2 text-xs": size === "sm",
                        "px-8 py-4 text-sm": size === "md",
                        "px-10 py-6 text-lg": size === "lg",
                    },
                    className
                )}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";

export { Button };
