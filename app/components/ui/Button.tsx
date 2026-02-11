import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ButtonProps extends HTMLMotionProps<"button"> {
    children: ReactNode;
    variant?: "primary" | "outline" | "ghost";
    className?: string;
}

export function Button({ children, variant = "primary", className, ...props }: ButtonProps) {
    const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group";

    const variants = {
        primary: "bg-teal-500 text-slate-900 hover:bg-teal-400 hover:shadow-[0_0_20px_rgba(45,212,191,0.5)]",
        outline: "border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white bg-transparent hover:bg-slate-800/50 backdrop-blur-sm",
        ghost: "text-slate-400 hover:text-teal-400 hover:bg-slate-800/30",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {variant === "primary" && (
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl scale-150" />
            )}
        </motion.button>
    );
}
