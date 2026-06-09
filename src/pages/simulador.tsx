import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, Wallet, Calendar, ArrowRight, ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const MIN_AMOUNT = 5000;
const MAX_AMOUNT = 5000000;
const MIN_MONTHS = 1;
const MAX_MONTHS = 120;

const fmt = (n: number) =>
  new Intl.NumberFormat("es-HN", { style: "currency", currency: "HNL", maximumFractionDigits: 0 }).format(n);

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

function SimuladorInner() {
  const [amount, setAmount] = useState(50000);
  const [rate, setRate] = useState(18);
  const [months, setMonths] = useState(24);

  const { monthly, total, interest } = useMemo(() => {
    const r = rate / 100 / 12;
    const m = months;
    const cuota = r === 0 ? amount / m : (amount * r) / (1 - Math.pow(1 + r, -m));
    const tot = cuota * m;
    return { monthly: cuota, total: tot, interest: tot - amount };
  }, [amount, rate, months]);

  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 size-[400px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Simulador</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl">
            Simula tu crédito en segundos
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Ingresa el monto y los meses que deseas calcular y obtén una cuota mensual referencial al instante.
          </p>
          <a
            href="https://conoceycompara.cnbs.gob.hn"
            target="_blank" rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-xs font-semibold hover:bg-white/20 transition"
          >
            Compara con otras instituciones — CNBS <ExternalLink className="size-3" />
          </a>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 rounded-3xl border border-border bg-card p-8 shadow-card"
          >
            <div className="flex items-center gap-3">
              <div className="size-11 rounded-xl bg-primary/10 grid place-items-center">
                <Calculator className="size-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Parámetros del crédito</h2>
            </div>

            <div className="mt-8 space-y-7">
              {/* MONTO */}
              <Field
                label="Monto del crédito"
                icon={<Wallet className="size-4 text-primary" />}
                value={fmt(amount)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-muted-foreground">L</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={MIN_AMOUNT}
                    max={MAX_AMOUNT}
                    step={1000}
                    value={amount}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      if (!Number.isNaN(n)) setAmount(n);
                    }}
                    onBlur={(e) => setAmount(clamp(Number(e.target.value) || MIN_AMOUNT, MIN_AMOUNT, MAX_AMOUNT))}
                    className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    placeholder="Ej: 50000"
                  />
                </div>
                <div className="mt-4">
                  <input
                    type="range" min={MIN_AMOUNT} max={MAX_AMOUNT} step={1000}
                    value={amount} onChange={(e) => setAmount(Number(e.target.value))}
                    className="range-cta"
                  />
                  <Scale labels={["L 5,000", "L 5,000,000"]} />
                </div>
              </Field>

              {/* TASA */}
              <Field
                label="Tasa de interés anual"
                icon={<TrendingUp className="size-4 text-primary" />}
                value={`${rate.toFixed(2)} %`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0} max={60} step={0.1}
                    value={rate}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      if (!Number.isNaN(n)) setRate(n);
                    }}
                    onBlur={(e) => setRate(clamp(Number(e.target.value) || 0, 0, 60))}
                    className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    placeholder="Ej: 18"
                  />
                  <span className="text-sm font-semibold text-muted-foreground">%</span>
                </div>
                <div className="mt-4">
                  <input
                    type="range" min={1} max={45} step={0.25}
                    value={rate} onChange={(e) => setRate(Number(e.target.value))}
                    className="range-cta"
                  />
                  <Scale labels={["1%", "45%"]} />
                </div>
              </Field>

              {/* MESES */}
              <Field
                label="Plazo en meses"
                icon={<Calendar className="size-4 text-primary" />}
                value={`${months} ${months === 1 ? "mes" : "meses"}`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={MIN_MONTHS}
                    max={MAX_MONTHS}
                    step={1}
                    value={months}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      if (!Number.isNaN(n)) setMonths(Math.floor(n));
                    }}
                    onBlur={(e) => setMonths(clamp(Math.floor(Number(e.target.value) || MIN_MONTHS), MIN_MONTHS, MAX_MONTHS))}
                    className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    placeholder="Ej: 24"
                  />
                  <span className="text-sm font-semibold text-muted-foreground whitespace-nowrap">meses</span>
                </div>
                <div className="mt-4">
                  <input
                    type="range" min={MIN_MONTHS} max={MAX_MONTHS} step={1}
                    value={months} onChange={(e) => setMonths(Number(e.target.value))}
                    className="range-cta"
                  />
                  <Scale labels={["1 m", "120 m"]} />
                </div>
              </Field>

              {/* Quick presets */}
              <div className="pt-2">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">Plazos sugeridos</div>
                <div className="flex flex-wrap gap-2">
                  {[6, 12, 24, 36, 48, 60, 72].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonths(m)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
                        months === m
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-foreground/70 border-border hover:bg-muted"
                      }`}
                    >
                      {m} m
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 rounded-3xl bg-gradient-primary text-white p-8 shadow-elegant flex flex-col h-fit lg:sticky lg:top-24"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-white/70">Cuota mensual estimada</span>
            <div className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight">{fmt(monthly)}</div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <Stat label="Total a pagar" value={fmt(total)} />
              <Stat label="Intereses" value={fmt(interest)} />
              <Stat label="Monto" value={fmt(amount)} />
              <Stat label="Plazo" value={`${months} m`} />
            </div>

            <Link
              to="/contacto"
              className="btn-cta mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              Solicitar este crédito <ArrowRight className="size-4" />
            </Link>
            <p className="mt-3 text-[11px] text-white/60 leading-relaxed">
              * Cálculo referencial usando cuota fija (sistema francés). La tasa final depende de la evaluación crediticia.
            </p>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({
  label, value, icon, children,
}: { label: string; value: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          {icon} {label}
        </div>
        <div className="text-sm font-semibold text-primary">{value}</div>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Scale({ labels }: { labels: [string, string] }) {
  return (
    <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
      <span>{labels[0]}</span>
      <span>{labels[1]}</span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/10 p-4">
      <div className="text-[11px] text-white/70">{label}</div>
      <div className="mt-1 text-base font-semibold">{value}</div>
    </div>
  );
}

export default function Simulador() {
  return (
    <>
      <Helmet>
        <title>Simulador de crédito — Financiera CODIMERSA</title>
        <meta name="description" content="Simula tu crédito en segundos: ingresa monto, tasa y plazo y obtén la cuota mensual estimada." />
        <meta property="og:title" content="Simulador financiero — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/simulador" />
        <link rel="canonical" href="https://codimersahn.com/simulador" />
      </Helmet>
      <SimuladorInner />
    </>
  );
}
