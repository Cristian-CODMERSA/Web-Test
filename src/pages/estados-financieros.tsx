import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { FileText, Download, Calendar, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

// NOTE: Replace href with the actual PDF URLs when available.
// Para publicar un PDF: súbelo a /public/docs/<archivo>.pdf y marca available: true.
const estados: Array<{ period: string; type: string; file: string; available: boolean }> = [
  { period: "Diciembre 2025", type: "Estados financieros", file: "/docs/estados-financieros-2025-12.pdf", available: false },
  // { period: "Junio 2025", type: "Estados financieros semestrales", file: "/docs/estados-financieros-2025-06.pdf", available: false },
  // { period: "Diciembre 2024", type: "Estados financieros auditados", file: "/docs/estados-financieros-2024-12.pdf", available: false },
  // { period: "Junio 2024", type: "Estados financieros semestrales", file: "/docs/estados-financieros-2024-06.pdf", available: false },
  // { period: "Diciembre 2023", type: "Estados financieros auditados", file: "/docs/estados-financieros-2023-12.pdf", available: false },
  // { period: "Diciembre 2022", type: "Estados financieros auditados", file: "/docs/estados-financieros-2022-12.pdf", available: false },
];

function EstadosFinancierosInner() {
  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 size-[420px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-glow">
            <FileText className="size-3.5" /> Transparencia
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl text-balance">
            Estados financieros
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            En cumplimiento con la normativa de la Comisión Nacional de Bancos y Seguros (CNBS), publicamos nuestros estados financieros para tu consulta.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-4">
            {estados.map((e, i) => {
              const Wrapper: any = e.available ? motion.a : motion.div;
              const linkProps = e.available
                ? { href: e.file, target: "_blank", rel: "noopener noreferrer" }
                : { "aria-disabled": true, title: "Próximamente disponible" };
              return (
                <Wrapper
                  key={e.period}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  {...linkProps}
                  className={`group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all ${
                    e.available
                      ? "hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 cursor-pointer"
                      : "opacity-60 cursor-not-allowed"
                  }`}
                >
                  <div className="size-12 shrink-0 rounded-xl bg-primary/10 grid place-items-center">
                    <FileText className="size-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground inline-flex items-center gap-1.5">
                      <Calendar className="size-3" /> {e.period}
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-foreground truncate">{e.type}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {e.available ? "Documento PDF · CODIMERSA" : "Próximamente"}
                    </p>
                  </div>
                  <div className="size-10 grid place-items-center rounded-full bg-secondary group-hover:bg-primary group-hover:text-primary-foreground transition">
                    <Download className="size-4" />
                  </div>
                </Wrapper>
              );
            })}
          </div>

          <motion.div
            {...fadeUp}
            className="mt-10 rounded-2xl border border-border bg-secondary/40 p-6 flex items-start gap-4"
          >
            <div className="size-10 shrink-0 rounded-full bg-primary/10 grid place-items-center">
              <ShieldCheck className="size-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Financiera CODIMERSA es una institución supervisada por la Comisión Nacional de Bancos y Seguros (CNBS) de Honduras. Los estados financieros se publican periódicamente conforme a la normativa vigente. Si requieres una versión específica que no encuentras aquí, contáctanos.
            </p>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default function EstadosFinancieros() {
  return (
    <>
      <Helmet>
        <title>Estados financieros — Financiera CODIMERSA</title>
        <meta name="description" content="Consulta y descarga los estados financieros publicados por Financiera CODIMERSA conforme a la normativa de la CNBS." />
        <meta property="og:title" content="Estados financieros — CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/estados-financieros" />
        <link rel="canonical" href="https://codimersahn.com/estados-financieros" />
      </Helmet>
      <EstadosFinancierosInner />
    </>
  );
}
