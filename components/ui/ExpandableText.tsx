"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ExpandableTextProps {
    text: string;
    maxChars?: number;
    className?: string;
}

export function ExpandableText({ text, maxChars = 200, className }: ExpandableTextProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    if (text.length <= maxChars) {
        return <p className={cn("leading-relaxed", className)}>{text}</p>;
    }

    const displayText = isExpanded ? text : `${text.slice(0, maxChars)}...`;

    return (
        <div className={className}>
            <p className="leading-relaxed inline">
                {displayText}
            </p>
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="ml-2 text-aroma-leaf font-bold hover:underline focus:outline-none text-sm transition-all duration-300"
            >
                {isExpanded ? "Ocultar" : "Seguir leyendo"}
            </button>
        </div>
    );
}
