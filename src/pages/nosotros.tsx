import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Sparkles, Users, ShieldCheck, Building2, TrendingUp, Smile, Globe2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const timeline = [
  { year: "1995", t: "Fundación", d: "El 16 de mayo nace CODIMERSA — Corporación de Inversiones Mercantiles S.A. — con un capital inicial de 10 millones de lempiras y oficina principal en Santa Rosa de Copán." },
  { year: "1996", t: "Filial Corquín", d: "Apertura de la primera filial en Corquín, Copán, ampliando la cobertura en el occidente del país." },
  { year: "2012", t: "Filial Quimistán", d: "Apertura de la filial en Quimistán, Santa Bárbara." },
  { year: "2018", t: "Filial San Marcos", d: "Apertura de la filial en San Marcos, Ocotepeque." },
  { year: "2022", t: "Filial La Entrada", d: "Apertura de la filial en La Entrada, Copán." },
  { year: "2023", t: "Filial La Esperanza", d: "Apertura de la filial en La Esperanza, Intibucá, consolidando 6 sucursales en Honduras." },
  { year: "Hoy", t: "31 años de trayectoria", d: "Capital superior a 180 millones de lempiras y posicionados en el 8º lugar entre las principales financieras del país." },
];

const values = [
  { icon: Target, t: "Misión", d: "Somos una institución financiera que contribuimos al desarrollo económico y social en la región, mejorando la calidad de vida de nuestros clientes, colaboradores y socios, brindando un servicio oportuno mediante la atención y asesoría personalizada." },
  { icon: Eye, t: "Visión", d: "Ser una de las instituciones líderes en la región en la prestación de servicios financieros, satisfaciendo las necesidades de nuestros clientes de manera ágil, eficiente y con calidad, cumpliendo con las regulaciones y normas éticas establecidas." },
];

const institutionalValues = [
  "Honestidad", "Confianza", "Solidaridad", "Respeto", "Transparencia", "Calidad", "Trabajo en equipo",
];

const institutionalPrinciples = [
  "Actitud de servicio", "Atención personalizada", "Innovación y mejora continua", "Responsabilidad social",
];

const pillars = [
  { icon: ShieldCheck, t: "Solidez", d: "Supervisada por la CNBS y auditorías externas que aseguran transparencia y cumplimiento normativo." },
  { icon: Users, t: "Cercanía", d: "Asesores que te conocen por nombre y entienden tu meta financiera." },
  { icon: Sparkles, t: "Innovación", d: "Modernización continua de procesos y experiencia del cliente." },
  { icon: Building2, t: "Cobertura", d: "6 sucursales estratégicas en el occidente de Honduras." },
];

const achievements = [
  { icon: TrendingUp, t: "Crecimiento de cartera", d: "Incremento sostenido en la cartera de clientes a lo largo de tres décadas." },
  { icon: Award, t: "Rentabilidad", d: "Aumento constante en los ingresos y rentabilidad de la institución." },
  { icon: Smile, t: "Satisfacción del cliente", d: "Mejora continua en la experiencia y satisfacción de quienes confían en nosotros." },
  { icon: Globe2, t: "Expansión regional", d: "Presencia consolidada en Copán, Ocotepeque, Santa Bárbara e Intibucá." },
];

function NosotrosInner() {
  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -top-32 -left-32 size-[400px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Nosotros</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance max-w-3xl">
            31 años impulsando el occidente de Honduras
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Corporación de Inversiones Mercantiles S.A. — CODIMERSA — una institución financiera hondureña dedicada a la intermediación financiera desde 1995.
          </p>
        </div>
      </section>

      {/* Historia */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Nuestra historia</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Una trayectoria construida con confianza
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">La Corporación de Inversiones Mercantiles S.A. (CODIMERSA)</strong> es una entidad del sector financiero hondureño que inició operaciones el <strong className="text-foreground">15 de mayo de 1995</strong>. Desde entonces se ha dedicado a brindar servicios mediante la intermediación financiera, consolidándose como una opción sólida en el mercado.
              </p>
              <p>
                Su portafolio de créditos se enfoca principalmente en los sectores de <strong className="text-foreground">vivienda, agricultura, comercio y consumo</strong>, con énfasis en garantías hipotecarias.
              </p>
              <p>
                La oficina principal de CODIMERSA se encuentra en <strong className="text-foreground">Santa Rosa de Copán</strong> y, con el paso de los años, ha expandido su presencia con filiales en Corquín, Quimistán, San Marcos, La Entrada y La Esperanza — sumando 6 sucursales en el occidente del país.
              </p>
              <p>
                CODIMERSA comenzó con un capital inicial de <strong className="text-foreground">10 millones de lempiras</strong> y, gracias al aporte continuo de sus socios, ha alcanzado un capital de <strong className="text-foreground">180 millones de lempiras</strong>, ubicándose en el <strong className="text-foreground">8º lugar</strong> entre las diez principales financieras del país por tamaño de cartera crediticia.
              </p>
              <p>
                Opera bajo la supervisión de la <strong className="text-foreground">Comisión Nacional de Bancos y Seguros (CNBS)</strong> y auditorías externas, garantizando cumplimiento normativo y gestión transparente. Su estructura organizacional incluye Junta Directiva, Gerencia General y jefaturas de departamentos y agencias.
              </p>
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-4 top-2 bottom-2 w-px bg-border" aria-hidden />
            <ul className="space-y-7">
              {timeline.map((item, i) => (
                <motion.li
                  key={item.year + item.t}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="relative pl-12"
                >
                  <span className="absolute left-0 top-1 size-8 rounded-full bg-primary/10 border-2 border-primary grid place-items-center">
                    <span className="size-2 rounded-full bg-[var(--cta)]" />
                  </span>
                  <div className="rounded-2xl border border-border bg-card p-5 hover:shadow-card transition">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-primary">{item.year}</span>
                      <h3 className="text-base font-semibold text-foreground">{item.t}</h3>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.d}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="bg-gradient-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">¿Quiénes somos?</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Misión y Visión
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-2xl border border-border bg-card p-8 hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 transition-all"
              >
                <div className="size-12 rounded-xl bg-primary/10 grid place-items-center">
                  <v.icon className="size-6 text-primary" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-foreground">{v.t}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{v.d}</p>
              </motion.div>
            ))}
          </div>

          {/* Valores y Principios */}
          <div className="mt-10 grid md:grid-cols-2 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-border bg-card p-8"
            >
              <div className="flex items-center gap-3">
                <Heart className="size-5 text-[var(--cta)]" />
                <h3 className="text-lg font-semibold text-foreground">Valores Institucionales</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {institutionalValues.map((v) => (
                  <li key={v} className="rounded-full bg-primary/5 border border-primary/15 text-primary px-3 py-1.5 text-sm font-medium">{v}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-2xl border border-border bg-card p-8"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="size-5 text-[var(--cta)]" />
                <h3 className="text-lg font-semibold text-foreground">Principios Institucionales</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {institutionalPrinciples.map((v) => (
                  <li key={v} className="rounded-full bg-[var(--cta)]/5 border border-[var(--cta)]/20 text-[var(--cta)] px-3 py-1.5 text-sm font-medium">{v}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pilares */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Lo que nos distingue</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">Nuestros pilares</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p, i) => (
              <motion.div
                key={p.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="rounded-2xl bg-card border border-border p-6 hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 transition-all"
              >
                <p.icon className="size-6 text-[var(--cta)]" />
                <h3 className="mt-4 font-semibold text-foreground">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Logros Obtenidos */}
      <section className="bg-gradient-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Logros obtenidos</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Resultados de toda una trayectoria
            </h2>
            <p className="mt-4 text-muted-foreground">
              Durante todos estos años, Financiera CODIMERSA ha sido de vital importancia en el desarrollo de importantes proyectos y en el apoyo al crecimiento económico de la región.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {achievements.map((a, i) => (
              <motion.div
                key={a.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card p-6 hover:shadow-elegant hover:-translate-y-1 transition-all"
              >
                <div className="size-11 rounded-xl bg-primary/10 grid place-items-center">
                  <a.icon className="size-5 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{a.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default function Nosotros() {
  return (
    <>
      <Helmet>
        <title>Nosotros — Financiera CODIMERSA</title>
        <meta name="description" content="Conoce la historia, misión, visión, valores y logros de Financiera CODIMERSA." />
        <meta property="og:title" content="Nosotros — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/nosotros" />
        <link rel="canonical" href="https://codimersahn.com/nosotros" />
      </Helmet>
      <NosotrosInner />
    </>
  );
}
