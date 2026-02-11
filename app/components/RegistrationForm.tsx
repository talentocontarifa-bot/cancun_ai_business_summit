'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Textarea } from "./ui/Textarea";

export function RegistrationForm() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("submitting");
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setStatus("success");
    };

    if (status === "success") {
        return (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-12 bg-teal-500/10 rounded-2xl border border-teal-500/20">
                <h3 className="text-3xl font-bold text-teal-400 mb-4">¡Registro Recibido!</h3>
                <p className="text-slate-300">Nos pondremos en contacto contigo pronto para confirmar tu acceso VIP.</p>
                <Button variant="outline" className="mt-8" onClick={() => setStatus("idle")}>Registrar a otro</Button>
            </motion.div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto backdrop-blur-3xl bg-slate-900/40 p-10 rounded-3xl border border-white/5 shadow-2xl">
            <h2 className="text-2xl font-bold text-center mb-8">Asegura tu lugar</h2>

            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Nombre Completo</label>
                    <Input placeholder="Juan Pérez" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Edad</label>
                    <Input type="number" placeholder="35" required min="18" max="100" />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Nombre del Negocio</label>
                    <Input placeholder="Tu Empresa S.A." required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Producto o Servicio</label>
                    <Input placeholder="Plataforma SaaS / Consultoría" required />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">¿Qué esperas recibir del evento?</label>
                <Textarea placeholder="Busco estrategias de liderazgo para la adopción de IA..." className="h-32" required />
            </div>

            <Button type="submit" className="w-full mt-4" disabled={status === "submitting"}>
                {status === "submitting" ? "Procesando..." : "Enviar Solicitud de Registro"}
            </Button>

            <p className="text-center text-xs text-slate-500 mt-4">
                Cupo limitado. Tu solicitud está sujeta a revisión debido a la alta demanda.
            </p>
        </form>
    );
}
