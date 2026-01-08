import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends HTMLAttributes<HTMLElement> {
    containerClassName?: string;
}

const Section = forwardRef<HTMLElement, SectionProps>(
    ({ className, containerClassName, children, ...props }, ref) => {
        return (
            <section
                ref={ref}
                className={cn("py-20 md:py-32 w-full", className)}
                {...props}
            >
                <div className={cn("container mx-auto px-6 md:px-12", containerClassName)}>
                    {children}
                </div>
            </section>
        );
    }
);
Section.displayName = "Section";

export { Section };
