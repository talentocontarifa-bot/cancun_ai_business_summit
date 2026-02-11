'use client';

import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Users, TrendingUp, Calendar, MapPin, CheckCircle2 } from "lucide-react"; // Import icons
import Image from "next/image";
import Link from "next/link";
import { Button } from "./components/ui/Button";
import { Countdown } from "./components/Countdown";
import { RegistrationForm } from "./components/RegistrationForm";
import { QuoteMarquee } from "./components/QuoteMarquee";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 overflow-x-hidden font-sans selection:bg-teal-500/30">

      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-900/50 radial-gradient(circle, transparent 20%, #0B1120 70%)" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white/5 bg-[#0B1120]/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Image src="/logo_full.svg" alt="Cancun AI Business Summit" width={240} height={80} className="h-14 w-auto drop-shadow-[0_0_15px_rgba(45,212,191,0.3)]" />
          </motion.div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <Link href="#about" className="hover:text-teal-400 transition-colors">Nosotros</Link>
            <Link href="#speakers" className="hover:text-teal-400 transition-colors">Ponentes</Link>
            <Link href="#agenda" className="hover:text-teal-400 transition-colors">Agenda</Link>
          </div>
          <Button variant="outline" className="hidden md:flex border-teal-500/50 text-teal-400 hover:bg-teal-500/10">
            Reservar Lugar
          </Button>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20">

        {/* Hero Background Image */}
        <div className="absolute top-0 left-0 w-full h-[120vh] overflow-hidden -z-10 pointer-events-none">
          <Image
            src="/header.webp"
            alt="Auditorio lleno"
            fill
            className="object-cover mix-blend-overlay opacity-40 select-none"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/80 via-[#0B1120]/60 to-[#0B1120]" />
        </div>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 mb-32 relative">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              23 de Marzo, 2026 | Cancún, México
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8 bg-gradient-to-br from-white via-slate-200 to-slate-500 bg-clip-text text-transparent"
            >
              El Futuro de los Negocios <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500 italic">Es Inteligencia.</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed"
            >
              Únete a líderes de élite para una cumbre transformadora sobre <span className="text-white">Marketing con IA</span>, <span className="text-white">Inteligencia Fiscal</span>, y <span className="text-white">Liderazgo de Próxima Generación</span>.
              Define tu estrategia para la era de la IA.
            </motion.p>

            <motion.div variants={fadeInUp} className="mb-12">
              <Countdown />
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-col md:flex-row gap-6 mb-12">
              <div className="p-4 rounded-xl bg-teal-500/10 border border-teal-500/20 backdrop-blur-md">
                <div className="text-xs text-teal-400 uppercase tracking-widest mb-1">Precio Preventa</div>
                <div className="text-3xl font-bold text-white">$1,200 <span className="text-sm font-normal text-slate-400">MXN</span></div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md opacity-60">
                <div className="text-xs text-slate-400 uppercase tracking-widest mb-1">Precio Regular</div>
                <div className="text-2xl font-bold text-white">$1,800 <span className="text-sm font-normal text-slate-400">MXN</span></div>
                <div className="text-[10px] text-slate-500">1 semana antes del evento</div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 items-center">
              <Link href="#register">
                <Button className="bg-teal-500 hover:bg-teal-400 text-slate-900 border-none px-8 py-6 text-lg shadow-[0_0_40px_-10px_rgba(45,212,191,0.3)]">
                  Asegura tu Pase VIP
                </Button>
              </Link>
              <Button variant="outline" className="px-8 py-6 text-lg border-white/10 hover:bg-white/5">
                Ver Agenda
              </Button>
            </motion.div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-20 w-screen relative left-[calc(-50vw+50%)]"
          >
            <QuoteMarquee />
          </motion.div>
        </section>

        {/* Stats / Trust */}
        <section className="border-y border-white/5 bg-white/[0.02] backdrop-blur-sm mb-32">
          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Asistentes", value: "500+" },
              { label: "Ponentes", value: "3 Keynotes" },
              { label: "Talleres", value: "12 Sesiones" },
              { label: "Networking", value: "Ilimitado" },
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Topics Grid */}
        <section id="about" className="max-w-7xl mx-auto px-6 mb-32">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3 sticky top-24">
              <h2 className="text-4xl font-bold mb-6">Domina los Tres Pilares del Negocio Moderno</h2>
              <p className="text-slate-400 mb-8">
                Nuestro plan de estudios está diseñado para brindarte conocimientos prácticos en las áreas más críticas de la evolución empresarial.
              </p>
              <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-teal-400 gap-2">
                Aprender más sobre los temas <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="md:w-2/3 grid gap-6">
              {[
                {
                  icon: <BrainCircuit className="w-8 h-8 text-teal-400" />,
                  title: "Marketing e IA",
                  desc: "Aprovecha la IA generativa para personalizar los viajes de los clientes a escala y automatizar la creación de contenido.",
                  speaker: "Christian Morales"
                },
                {
                  icon: <TrendingUp className="w-8 h-8 text-blue-400" />,
                  title: "Inteligencia Fiscal",
                  desc: "Navega paisajes fiscales complejos con modelos predictivos impulsados por IA y automatización de cumplimiento.",
                  speaker: "Veronica Madrazo"
                },
                {
                  icon: <Users className="w-8 h-8 text-purple-400" />,
                  title: "Liderazgo en la Era de la IA",
                  desc: "Redefine tu estilo de liderazgo para gestionar equipos híbridos humano-IA e impulsar la innovación.",
                  speaker: "Rufino Santa Rosa"
                }
              ].map((topic, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-teal-500/30 transition-colors group"
                >
                  <div className="mb-6 p-3 bg-white/5 w-fit rounded-xl group-hover:bg-teal-500/10 transition-colors">
                    {topic.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{topic.title}</h3>
                  <p className="text-slate-400 mb-4 leading-relaxed">{topic.desc}</p>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span className="w-6 h-[1px] bg-slate-700"></span>
                    Con {topic.speaker}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Speakers Section */}
        <section id="speakers" className="max-w-7xl mx-auto px-6 mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Visionarios de Clase Mundial</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Aprende directamente de los pioneros que están dando forma al futuro de los negocios en México y más allá.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Veronica Madrazo",
                role: "Experta en Inteligencia Fiscal",
                topic: "Sistemas de Cumplimiento Inteligente",
                image: "/vero.webp"
              },
              {
                name: "Christian Morales",
                role: "Estratega de IA en Marketing",
                topic: "La Marca Algorítmica",
                image: "/christian.webp"
              },
              {
                name: "Rufino Santa Rosa",
                role: "Coach de Liderazgo y CEO",
                topic: "Liderando a través de la Disrupción",
                image: "/rufino.webp"
              }
            ].map((speaker, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90 z-10 pointer-events-none rounded-2xl" />
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-slate-800">
                  {speaker.image.startsWith("/placeholder") ? (
                    <div className="absolute inset-0 bg-slate-800 flex items-center justify-center text-slate-600 font-mono text-xs p-4 text-center">
                      [Image: {speaker.name}]
                      <br />
                      (Add file to public/ directory)
                    </div>
                  ) : (
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      fill
                      className="object-cover transition-all duration-500 grayscale group-hover:grayscale-0 group-hover:scale-110"
                    />
                  )}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <div className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wider text-teal-900 bg-teal-400 rounded-full">
                    KEYNOTE
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{speaker.name}</h3>
                  <p className="text-teal-400 text-sm mb-2">{speaker.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Location Map */}
        <section className="max-w-7xl mx-auto px-6 mb-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Ubicación Estratégica</h2>
            <p className="text-slate-400">Cancún Center: Conventions & Exhibitions</p>
          </div>
          <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-[400px] grayscale hover:grayscale-0 transition-all duration-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.976692358897!2d-86.74830302497676!3d21.13791168053896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4c2c00aa179789%3A0xc354673891795c47!2sCancun%20International%20Convention%20Center%20(Cancun%20ICC)!5e0!3m2!1ses-419!2smx!4v1707612345678!5m2!1ses-419!2smx"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>

        {/* Registration */}
        <section id="register" className="max-w-4xl mx-auto px-6 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Solicita tu Invitación</h2>
            <p className="text-slate-400">Únete a la lista de espera para la cumbre de negocios más exclusiva de Latinoamérica.</p>
          </div>
          <RegistrationForm />
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-black/20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-sm">
            © 2026 Cancun AI Business Summit. Todos los derechos reservados.
          </div>
          <div className="flex gap-6 text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
