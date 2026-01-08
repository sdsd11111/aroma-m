"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeInProps {
    children: ReactNode;
    delay?: number;
    direction?: "up" | "down" | "left" | "right";
    duration?: number;
    className?: string;
}

export function FadeIn({ children, delay = 0, direction = "up", duration = 0.6, className }: FadeInProps) {
    const directions = {
        up: { y: 20 },
        down: { y: -20 },
        left: { x: 20 },
        right: { x: -20 },
    };

    return (
        <motion.div
            className={className}
            initial={{
                opacity: 0,
                y: direction === "up" || direction === "down" ? directions[direction].y : 0,
                x: direction === "left" || direction === "right" ? directions[direction].x : 0,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                x: 0,
            }}
            viewport={{ once: true }}
            transition={{
                duration: duration,
                delay: delay,
                ease: "easeOut",
            }}
        >
            {children}
        </motion.div>
    );
}
