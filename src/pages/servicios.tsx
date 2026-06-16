import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { HandCoins, Building2, Wallet, Landmark, PiggyBank, Home as HomeIcon, ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const services = [
  { icon: HomeIcon, title: "Préstamos con fondos BANHPROVI", desc: "Financiamiento para vivienda y sectores productivos con condiciones preferenciales BANHPROVI.", features: ["Tasas preferenciales", "Plazos amplios", "Para vivienda y producción"] },
  { icon: HandCoins, title: "Préstamos con fondos propios", desc: "Soluciones de crédito ágiles y flexibles respaldadas por Financiera CODIMERSA.", features: ["Aprobación rápida", "Plazos flexibles", "Atención personalizada"] },
  { icon: Landmark, title: "Préstamos RAP", desc: "Créditos del Régimen de Aportaciones Privadas (RAP) para afiliados, con tasas accesibles.", features: ["Tasas accesibles", "Para afiliados RAP", "Trámite sencillo"] },
  { icon: PiggyBank, title: "Depósitos a Plazo Fijo", desc: "Haz crecer tu dinero con rendimientos competitivos y plazos a tu medida.", features: ["Rendimientos competitivos", "Plazos a tu medida", "Seguridad garantizada"] },
  { icon: Wallet, title: "Préstamos de consumo", desc: "Financiamiento para consolidar deudas, adquisición de vehículo, tratamientos médicos y clínicos, educación o imprevistos.", features: ["Comprobante de Uso", "Cuotas accesibles", "Respuesta ágil"] },
  { icon: Building2, title: "Créditos comerciales", desc: "Capital de trabajo e inversión para emprendedores, comerciantes y empresas.", features: ["Capital de trabajo", "Asesoría financiera", "Planes a medida"] },
];

function ServiciosInner() {
  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 size-[400px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Servicios</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance max-w-3xl">
            Productos financieros para cada etapa
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Soluciones diseñadas para personas, emprendedores y empresas hondureñas.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card p-7 hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 transition-all"
            >
              <div className="size-12 rounded-xl bg-primary/10 grid place-items-center">
                <s.icon className="size-6 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <ul className="mt-5 space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Check className="size-4 text-primary" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/contacto" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary link-hover-cta">
                Solicitar información <ArrowRight className="size-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

export default function Servicios() {
  return (
    <>
      <Helmet>
        <title>Servicios — Financiera CODIMERSA</title>
        <meta name="description" content="Préstamos personales, crédito empresarial, ahorros, inversiones y más servicios financieros en Honduras." />
        <meta property="og:title" content="Servicios — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/servicios" />
        <link rel="canonical" href="https://codimersahn.com/servicios" />
      </Helmet>
      <ServiciosInner />
    </>
  );
}
