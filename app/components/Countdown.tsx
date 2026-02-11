'use client';

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export function Countdown() {
    const targetDate = new Date("2026-03-23T09:00:00").getTime();
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(timer);
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000),
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    const Item = ({ value, label }: { value: number, label: string }) => (
        <div className="flex flex-col items-center">
            <div className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400 font-mono tracking-tighter">
                {String(value).padStart(2, '0')}
            </div>
            <div className="text-xs md:text-sm font-medium text-teal-500 uppercase tracking-widest mt-2">{label}</div>
        </div>
    );

    return (
        <div className="w-full max-w-4xl mx-auto py-12 px-6">
            <div className="grid grid-cols-4 gap-4 text-center divide-x divide-white/10">
                <Item value={timeLeft.days} label="Días" />
                <Item value={timeLeft.hours} label="Horas" />
                <Item value={timeLeft.minutes} label="Minutos" />
                <Item value={timeLeft.seconds} label="Segundos" />
            </div>
        </div>
    );
}
