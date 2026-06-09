import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const faqs = [
  { q: "¿Qué requisitos necesito para solicitar un préstamo?", a: "Necesitas tu identificación vigente, comprobantes de ingresos y referencias. Nuestros asesores te guiarán en cada paso del proceso." },
  { q: "¿Cuánto tiempo tarda la aprobación de un crédito?", a: "Los tiempos varían según el producto, pero la mayoría de las solicitudes se resuelven en 24 a 72 horas hábiles." },
  { q: "¿Puedo abrir una cuenta de ahorros en línea?", a: "Sí, puedes iniciar tu solicitud en línea y completar el proceso en la sucursal más cercana." },
  { q: "¿Es segura mi información financiera?", a: "Aplicamos los más altos estándares de seguridad bancaria, encriptación y autenticación para proteger tu información." },
  { q: "¿Qué tipos de inversión ofrecen?", a: "Ofrecemos certificados a plazo, inversiones programadas y otros instrumentos. Un asesor te ayudará a elegir el más adecuado." },
  { q: "¿Tienen banca digital?", a: "Sí, nuestra plataforma digital te permite consultar saldos, hacer transferencias y administrar tus productos 24/7." },
];

function FaqInner() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 size-[400px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">FAQ</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl">
            Preguntas frecuentes
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Resuelve las dudas más comunes sobre nuestros servicios financieros.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl border border-border bg-card overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-medium text-foreground">{f.q}</span>
                  <Plus className={`size-5 text-primary shrink-0 transition-transform ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}

export default function Faq() {
  return (
    <>
      <Helmet>
        <title>Preguntas frecuentes — Financiera CODIMERSA</title>
        <meta name="description" content="Resuelve tus dudas sobre los servicios financieros de Financiera CODIMERSA." />
        <meta property="og:title" content="FAQ — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/faq" />
        <link rel="canonical" href="https://codimersahn.com/faq" />
      </Helmet>
      <FaqInner />
    </>
  );
}
