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
                "skeuo-button relative px-8 py-4 rounded-2xl text-foreground font-sans tracking-[0.15em] uppercase text-[10px] font-medium overflow-hidden",
                "flex items-center justify-center gap-3 backdrop-blur-sm",
                className
            )}
        >
            <span className="relative z-10 opacity-90">{children}</span>
            {/* Precision highlight */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5 pointer-events-none" />
        </motion.button>
    );
}
