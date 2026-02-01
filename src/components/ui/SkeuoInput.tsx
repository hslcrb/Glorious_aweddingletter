"use client";

import { cn } from "@/lib/utils";

interface SkeuoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export default function SkeuoInput({ label, className, ...props }: SkeuoInputProps) {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && <label className="font-serif text-[10px] uppercase tracking-widest text-gold/60 ml-1">{label}</label>}
            <div className="relative group">
                <input
                    className={cn(
                        "w-full bg-[#0a0a0a] border-none rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none transition-all",
                        "shadow-[inset_4px_4px_8px_#050505,inset_-2px_-2px_6px_#1a1a1a]",
                        "placeholder:text-white/10 font-sans",
                        className
                    )}
                    {...props}
                />
                {/* Subtle highlight line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold-start/30 transition-all duration-500 group-focus-within:w-[80%]" />
            </div>
        </div>
    );
}
