"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SkeuoButtonProps {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
}

export default function SkeuoButton({ children, className, onClick }: SkeuoButtonProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                "skeuo-button relative px-8 py-4 rounded-xl text-foreground font-sans tracking-wide uppercase text-sm font-semibold overflow-hidden",
                "flex items-center justify-center gap-2",
                className
            )}
        >
            <span className="relative z-10">{children}</span>
            {/* Subtle shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
        </motion.button>
    );
}
