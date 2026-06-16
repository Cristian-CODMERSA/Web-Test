import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ShieldCheck, Zap, Users, TrendingUp, Sparkles,
  Wallet, Building2, HandCoins, BadgeCheck, ChevronRight,
  BarChart3, Clock, Globe, Headset, Landmark, PiggyBank,
  GraduationCap, Home as HomeIcon, Car, MapPin, ExternalLink,
  Newspaper, FileText, Calendar, Megaphone, ChevronLeft,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import heroImg from "@/assets/hero-finance.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const controls = animate(count, target, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, [target, count]);

  useEffect(() => {
    return rounded.on("change", (v) => setDisplay(String(v)));
  }, [rounded]);

  return <>{prefix}{display}{suffix}</>;
}

const slides = [
  {
    tag: "31 años de trayectoria",
    title: "Tres décadas acompañando al occidente de Honduras",
    desc: "Desde 1995 ofrecemos soluciones financieras seguras y accesibles para personas y empresas.",
    gradient: "from-primary to-primary-glow",
    icon: Landmark,
  },
  {
    tag: "Depósitos a Plazo Fijo",
    title: "Haz crecer tu dinero con tasas competitivas",
    desc: "Rendimientos atractivos con la seguridad de una institución supervisada por la CNBS.",
    gradient: "from-[#dc2626] to-[#7f1d1d]",
    icon: PiggyBank,
  },
  {
    tag: "Préstamos BANHPROVI",
    title: "Financiamiento con condiciones preferenciales",
    desc: "Apoyamos tus proyectos de vivienda y producción con tasas y plazos especiales.",
    gradient: "from-navy to-primary",
    icon: HandCoins,
  },
  {
    tag: "Ciberseguridad",
    title: "Tu dinero seguro, tu información protegida",
    desc: "Nunca compartas claves ni códigos. CODIMERSA jamás te los pedirá por WhatsApp, SMS o correo.",
    gradient: "from-[#1e3a8a] to-[#dc2626]",
    icon: ShieldCheck,
  },
];

function HomeCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 15000);
    return () => clearInterval(t);
  }, []);
  const slide = slides[i];
  return (
    <section className="py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl shadow-elegant border border-border h-[220px] sm:h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} text-white p-6 sm:p-10 flex items-center`}
            >
              <div className="absolute -top-20 -right-20 size-64 rounded-full bg-white/15 blur-3xl" />
              <div className="relative flex items-center gap-5 sm:gap-8 w-full">
                <div className="hidden sm:grid shrink-0 size-16 rounded-2xl bg-white/15 backdrop-blur place-items-center">
                  <slide.icon className="size-8" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
                    {slide.tag}
                  </span>
                  <h3 className="mt-1.5 text-lg sm:text-2xl font-bold leading-tight">
                    {slide.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/80 max-w-xl line-clamp-2">
                    {slide.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute right-4 bottom-4 flex items-center gap-2">
            <button
              type="button"
              aria-label="Anterior"
              onClick={() => setI((v) => (v - 1 + slides.length) % slides.length)}
              className="size-8 grid place-items-center rounded-full bg-white/20 hover:bg-white/30 backdrop-blur text-white transition"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Siguiente"
              onClick={() => setI((v) => (v + 1) % slides.length)}
              className="size-8 grid place-items-center rounded-full bg-white/20 hover:bg-white/30 backdrop-blur text-white transition"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <div className="absolute left-4 bottom-4 flex items-center gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Ir al slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === i ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeInner() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="absolute inset-0 opacity-30 mix-blend-overlay">
          <div className="absolute -top-40 -left-40 size-[500px] rounded-full bg-primary-glow blur-3xl" />
          <div className="absolute -bottom-40 -right-40 size-[600px] rounded-full bg-primary blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-28 lg:pt-32 lg:pb-36 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
              Institución financiera hondureña
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-[1.05]">
              Soluciones <span className="bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">inmediatas y seguras</span> para su inversión
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
              En Financiera CODIMERSA impulsamos el crecimiento de nuestros clientes mediante servicios financieros seguros, ágiles y accesibles en el occidente de Honduras.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/servicios" className="btn-cta inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold">
                Conoce Nuestros Servicios <ArrowRight className="size-4" />
              </Link>
              <Link to="/contacto" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold backdrop-blur-sm hover:bg-white/10 transition">
                Contáctanos
              </Link>
              <a
                href="https://conoceycompara.cnbs.gob.hn"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-navy px-6 py-3.5 text-sm font-semibold hover:bg-white/90 transition shadow-elegant"
              >
                Conoce y Compara — CNBS <ExternalLink className="size-4" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/70">
              {["Regulada por CNBS", "6 sucursales", "Atención cercana"].map((t) => (
                <div key={t} className="flex items-center gap-2"><BadgeCheck className="size-4 text-primary-glow" /> {t}</div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary-glow/30 blur-3xl rounded-full" />
            <img
              src={heroImg}
              alt="Dashboard financiero moderno"
              width={1536}
              height={1152}
              className="relative rounded-3xl shadow-2xl ring-1 ring-white/10"
            />
          </motion.div>
        </div>
      </section>

      {/* STATS DASHBOARD */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { v: 31, suffix: "+", l: "Años de trayectoria", icon: Landmark },
            { v: 30, suffix: "K+", l: "Clientes atendidos", icon: Users },
            { v: 6, suffix: "", l: "Sucursales en Honduras", icon: Globe },
            { v: 98, suffix: "%", l: "Tasa de satisfacción", icon: ShieldCheck },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center justify-center lg:justify-start gap-3">
                <div className="size-10 rounded-lg bg-primary/10 grid place-items-center shrink-0">
                  <s.icon className="size-5 text-primary" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
                  <AnimatedCounter target={s.v} suffix={s.suffix} />
                </div>
              </div>
              <div className="mt-2 text-sm text-muted-foreground font-medium">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CAROUSEL */}
      <HomeCarousel />

      {/* SERVICES */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Servicios</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Productos diseñados para tu crecimiento
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Soluciones financieras adaptadas a las necesidades de personas, emprendedores y empresas hondureñas.
            </p>
          </motion.div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: HomeIcon, title: "Préstamos con fondos BANHPROVI", desc: "Financiamiento para vivienda y producción con condiciones preferenciales BANHPROVI." },
              { icon: HandCoins, title: "Préstamos con fondos propios", desc: "Soluciones de crédito ágiles y flexibles respaldadas por Financiera CODIMERSA." },
              { icon: Landmark, title: "Préstamos RAP", desc: "Créditos del Régimen de Aportaciones Privadas (RAP) para afiliados." },
              { icon: PiggyBank, title: "Depósitos a Plazo Fijo", desc: "Haz crecer tu dinero con rendimientos competitivos y plazos a tu medida." },
              { icon: Wallet, title: "Préstamos de consumo", desc: "Financiamiento para consolidar deudas, adquisición de vehículo, tratamientos médicos y clínicos." },
              { icon: Building2, title: "Créditos comerciales", desc: "Capital de trabajo e inversión para emprendedores, comerciantes y empresas." },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative rounded-2xl border border-border bg-card p-7 hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 transition-all"
              >
                <div className="size-12 rounded-xl bg-primary/10 grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <s.icon className="size-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <Link to="/servicios" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary link-hover-cta">
                  Saber más <ChevronRight className="size-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIOS — DASHBOARD STYLE */}
      <section className="bg-gradient-subtle py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Beneficios</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Ventajas de ser cliente CODIMERSA
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Una experiencia financiera pensada para hondureños que buscan seguridad, rapidez y atención de primera.
            </p>
          </motion.div>

          {/* Bento dashboard grid */}
         <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 — large card */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="md:col-span-2 lg:col-span-2 rounded-2xl border border-border bg-card p-8 hover:shadow-elegant hover:-translate-y-1 transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="size-14 rounded-2xl bg-gradient-primary grid place-items-center shadow-elegant">
                  <ShieldCheck className="size-7 text-white" />
                </div>
                <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  Seguridad
                </div>
              </div>

              <h3 className="mt-6 text-xl font-bold text-foreground">
                Protección de tus fondos y datos
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-md">
                Tus fondos y datos están resguardados con altos estándares de seguridad informática y protocolos de cifrado de nivel bancario.
              </p>

              <div className="mt-6 flex items-center gap-4">
                {[
                  { v: 99.9, suffix: "%", l: "Uptime" },
                  { v: 256, suffix: "-bit", l: "Cifrado" },
                ].map((b) => (
                  <div key={b.l} className="rounded-xl bg-secondary/60 px-4 py-3 text-center">
                    <div className="text-lg font-bold text-navy">
                      <AnimatedCounter target={b.v} suffix={b.suffix} />
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                      {b.l}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border border-border bg-card p-7 hover:shadow-elegant hover:-translate-y-1 transition-all group"
            >
              <div className="size-12 rounded-xl bg-[var(--cta)]/10 grid place-items-center">
                <Zap className="size-6 text-[var(--cta)]" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-foreground">
                Procesos ágiles
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Gestionamos tus solicitudes con eficiencia, con tiempos de respuesta de hasta un mes como máximo según el tipo de trámite.
              </p>

              <div className="mt-5 text-3xl font-extrabold text-navy">
                <AnimatedCounter target={1} suffix=" Mes" />
              </div>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="rounded-2xl border border-border bg-card p-7 hover:shadow-elegant hover:-translate-y-1 transition-all group"
            >
              <div className="size-12 rounded-xl bg-primary/10 grid place-items-center">
                <Headset className="size-6 text-primary" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-foreground">
                Atención cercana
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Asesores que te conocen por nombre y entienden tus metas financieras.
              </p>

              <div className="mt-5 flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["AA", "CB", "JM"].map((ini) => (
                    <div
                      key={ini}
                      className="size-8 rounded-full bg-gradient-primary text-white text-[10px] font-bold grid place-items-center ring-2 ring-white"
                    >
                      {ini}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  +10 asesores
                </span>
              </div>
            </motion.div>

            {/* Feature 4 */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl border border-border bg-card p-7 hover:shadow-elegant hover:-translate-y-1 transition-all group"
            >
              <div className="size-12 rounded-xl bg-primary/10 grid place-items-center">
                <BarChart3 className="size-6 text-primary" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-foreground">
                Tasas competitivas
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Intereses favorables diseñados para maximizar tu ahorro o minimizar el costo de tu crédito.
              </p>

              <div className="mt-5 flex items-end gap-1 h-10">
                {[35, 55, 40, 70, 50, 85, 65].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-primary/80 group-hover:bg-[var(--cta)] transition-colors"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Feature 5 */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="rounded-2xl border border-border bg-card p-7 hover:shadow-elegant hover:-translate-y-1 transition-all group"
            >
              <div className="size-12 rounded-xl bg-[var(--cta)]/10 grid place-items-center">
                <Clock className="size-6 text-[var(--cta)]" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-foreground">
                Horario de atención
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Te atendemos en nuestras oficinas de lunes a viernes y sábados hasta el mediodía.
              </p>

              <div className="mt-3 text-xs text-muted-foreground">
                Visítanos en horario laboral para realizar tus operaciones y consultas.
              </div>
            </motion.div>

            {/* Feature 6 — large card */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="md:col-span-2 lg:col-span-2 rounded-2xl border border-border bg-card p-8 hover:shadow-elegant hover:-translate-y-1 transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="size-14 rounded-2xl bg-gradient-primary grid place-items-center shadow-elegant">
                  <PiggyBank className="size-7 text-white" />
                </div>
                <div className="rounded-full bg-[var(--cta)]/10 px-3 py-1 text-xs font-semibold text-[var(--cta)]">
                  Soluciones
                </div>
              </div>

              <h3 className="mt-6 text-xl font-bold text-foreground">
                Soluciones financieras para hacer crecer tu dinero
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-md">
                Ofrecemos depósitos a plazo fijo, cuentas de ahorro y una variedad de créditos como consumo, vivienda y agro.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { l: "Ahorro" },
                  { l: "Plazo fijo" },
                  { l: "Créditos" },
                ].map((b) => (
                  <div key={b.l} className="rounded-xl bg-secondary/60 px-3 py-3 text-center">
                    <div className="text-base font-bold text-navy">{b.l}</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                      Productos
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* TESTIMONIOS */}
      {/* <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Testimonios</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Lo que dicen nuestros clientes
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Miles de personas y empresas en Honduras confían en nosotros para sus metas financieras.
            </p>
          </motion.div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { name: "María Fernández", role: "Emprendedora, Tegucigalpa", quote: "El proceso fue rapidísimo y la atención impecable. Pude expandir mi negocio en menos de un mes." },
              { name: "Carlos Aguilar", role: "Comerciante, San Pedro Sula", quote: "Llevan años acompañándome. Tasas justas, transparencia y un trato realmente cercano." },
              { name: "Lucía Martínez", role: "Profesional independiente, La Ceiba", quote: "La banca digital me permitió manejar todo desde el celular sin ir a sucursal. Muy recomendados." },
            ].map((t, i) => (
              <motion.figure
                key={t.name}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-2xl border border-border bg-card p-7 hover:shadow-elegant transition"
              >
                <div className="flex gap-0.5 text-[var(--cta)]" aria-label="5 estrellas">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <svg key={k} width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ))}
                </div>
                <blockquote className="mt-4 text-foreground leading-relaxed">"{t.quote}"</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <div className="size-10 rounded-full bg-gradient-primary text-white grid place-items-center font-semibold text-sm">
                    {t.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section> */}

      {/* EDUCACION FINANCIERA */}
      <section className="bg-gradient-subtle py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <GraduationCap className="size-3.5" /> Educación financiera
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Aprende a tomar mejores decisiones con tu dinero
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Guías prácticas sobre ahorro, presupuesto, manejo del crédito e inversión. 
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/educacion" className="btn-cta inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold">
                Ver contenido <ArrowRight className="size-4" />
              </Link>
              <a
                href="https://conoceycompara.cnbs.gob.hn"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 text-primary px-6 py-3.5 text-sm font-semibold hover:bg-primary/5 transition"
              >
                Conoce y Compara — CNBS <ExternalLink className="size-4" />
              </a>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="grid grid-cols-2 gap-4">
            {[
              { icon: PiggyBank, t: "Ahorro inteligente", c: "Cómo destinar el 10–20% de tus ingresos." },
              { icon: BarChart3, t: "Presupuesto 50/30/20", c: "Una metodología simple que funciona." },
              { icon: ShieldCheck, t: "Historial crediticio", c: "Construye y protege tu score." },
              { icon: TrendingUp, t: "Ahorrar vs invertir", c: "Cuándo y para qué usar cada uno." },
            ].map((item, i) => (
              <motion.div
                key={item.t}
                {...fadeUp}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
                className="rounded-2xl border border-border bg-card p-5 hover:shadow-elegant hover:-translate-y-1 transition-all"
              >
                <div className="size-10 rounded-xl bg-primary/10 grid place-items-center">
                  <item.icon className="size-5 text-primary" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-foreground">{item.t}</h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{item.c}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ACTIVOS EVENTUALES */}
      {/* <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Activos eventuales</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Activos en venta con condiciones especiales
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Casas, terrenos, locales y vehículos disponibles. Consulta el catálogo y encuentra oportunidades únicas.
            </p>
          </motion.div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: HomeIcon, t: "Casas", c: "Residenciales y de campo en el occidente del país." },
              { icon: MapPin, t: "Terrenos", c: "Urbanos, agrícolas y urbanizables." },
              { icon: Building2, t: "Locales y bodegas", c: "Espacios comerciales y de almacenamiento." },
              { icon: Car, t: "Vehículos", c: "Pickups, camiones y unidades particulares." },
            ].map((c, i) => (
              <motion.div
                key={c.t}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group rounded-2xl border border-border bg-card p-6 hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 transition-all"
              >
                <div className="size-12 rounded-xl bg-gradient-primary grid place-items-center shadow-elegant">
                  <c.icon className="size-6 text-white" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.c}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/activos-en-venta" className="btn-cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
              Ver catálogo completo <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section> */}

      {/* NEWS + ESTADOS FINANCIEROS */}
      <section className="bg-gradient-subtle py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-6">
          <motion.div {...fadeUp} className="lg:col-span-2 rounded-3xl border border-border bg-card p-8 sm:p-10">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <Newspaper className="size-3.5" /> Noticias y publicaciones
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">Mantente al día con CODIMERSA</h3>
              </div>
              <Link to="/noticias" className="text-sm font-semibold text-primary inline-flex items-center gap-1 link-hover-cta">
                Ver todo <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {[
                { cat: "Aniversario", title: "31 años acompañando al occidente de Honduras", date: "16 may 2026" },
                { cat: "Comunicado", title: "Tasas competitivas en depósitos a plazo fijo", date: "Vigente" },
                { cat: "Alerta", title: "Cuidado con nuevas modalidades de fraude digital", date: "Actualizado" },
                { cat: "Producto", title: "Financiamiento BANHPROVI en todas las sucursales", date: "Vigente" },
              ].map((n) => (
                <Link
                  key={n.title}
                  to="/noticias"
                  className="group rounded-xl border border-border bg-background p-5 hover:shadow-card hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[var(--cta)]/10 text-[var(--cta)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">{n.cat}</span>
                    <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1"><Calendar className="size-3" /> {n.date}</span>
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-foreground leading-snug">{n.title}</h4>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="rounded-3xl bg-gradient-hero text-white p-8 sm:p-10 shadow-elegant overflow-hidden relative">
            <div className="absolute -bottom-20 -right-20 size-64 rounded-full bg-primary-glow/30 blur-3xl" />
            <div className="relative">
              <div className="size-12 rounded-2xl bg-white/15 grid place-items-center">
                <FileText className="size-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Estados financieros</h3>
              <p className="mt-2 text-sm text-white/80 leading-relaxed">
                En cumplimiento con la CNBS publicamos nuestros estados financieros en formato PDF para tu consulta.
              </p>
              <Link
                to="/estados-financieros"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-navy px-5 py-3 text-sm font-semibold hover:bg-white/90 transition"
              >
                <Megaphone className="size-4" /> Ver y descargar
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl bg-gradient-hero text-white p-10 sm:p-16 text-center shadow-elegant"
          >
            <div className="absolute -top-20 -right-20 size-80 rounded-full bg-primary-glow/40 blur-3xl" />
            <h2 className="relative text-3xl sm:text-4xl font-bold text-balance">¿Listo para dar el siguiente paso?</h2>
            <p className="relative mt-4 text-white/80 max-w-xl mx-auto">
              Conversemos sobre cómo podemos ayudarte a alcanzar tus metas financieras.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-3 justify-center">
              <Link to="/contacto" className="btn-cta inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold">
                Solicitar Información <ArrowRight className="size-4" />
              </Link>
              <Link to="/sucursales" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold hover:bg-white/10 transition">
                Visita una sucursal
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Financiera CODIMERSA — Soluciones inmediatas y seguras para su inversión.</title>
        <meta name="description" content="Servicios financieros seguros, ágiles y accesibles para personas y empresas en Honduras." />
        <meta property="og:title" content="Financiera CODIMERSA" />
        <meta property="og:description" content="Soluciones inmediatas y seguras para su inversión." />
        <meta property="og:url" content="https://codimersahn.com/" />
        <link rel="canonical" href="https://codimersahn.com/" />
      </Helmet>
      <HomeInner />
    </>
  );
}
