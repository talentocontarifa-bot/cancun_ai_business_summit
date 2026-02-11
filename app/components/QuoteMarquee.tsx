'use client';

import { motion } from "framer-motion";

const quotes = [
    {
        text: "La IA no reemplazará a los gerentes, pero los gerentes que usen IA reemplazarán a los que no.",
        author: "Rob Thomas",
        role: "SVP, IBM"
    },
    {
        text: "El marketing ya no se trata de las cosas que vendes, sino de las historias que cuentas.",
        author: "Seth Godin",
        role: "Autor Best-Seller"
    },
    {
        text: "La Inteligencia Artificial es la nueva electricidad.",
        author: "Andrew Ng",
        role: "Co-fundador, Coursera"
    },
    {
        text: "La mejor forma de predecir el futuro es crearlo.",
        author: "Peter Drucker",
        role: "Padre del Management Moderno"
    },
    {
        text: "La privacidad es el futuro del marketing.",
        author: "Tim Cook",
        role: "CEO, Apple"
    }
];

export function QuoteMarquee() {
    return (
        <div className="w-full overflow-hidden py-12 relative">
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#0B1120] via-transparent to-[#0B1120]" />

            <div className="flex">
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 80,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="flex gap-8 px-4 flex-shrink-0"
                >
                    {/* Duplicate list enough times to fill screen and loop smoothly */}
                    {[...quotes, ...quotes, ...quotes, ...quotes].map((quote, i) => (
                        <div
                            key={i}
                            className="w-[350px] p-6 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-teal-500/30 hover:bg-white/[0.05] transition-colors group flex-shrink-0"
                        >
                            <p className="text-lg text-slate-300 italic mb-4 font-light leading-relaxed">"{quote.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-[1px] bg-teal-500/50 group-hover:bg-teal-400 transition-colors"></div>
                                <div>
                                    <div className="text-sm font-bold text-white mb-0.5">{quote.author}</div>
                                    <div className="text-xs text-teal-400/80 uppercase tracking-wider">{quote.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
