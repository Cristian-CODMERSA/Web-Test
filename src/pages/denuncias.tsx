import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Shield, Send, CheckCircle2, Loader2, AlertCircle, Lock, Eye, MessageSquareWarning } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { supabase } from "@/integrations/supabase/client";

const sucursales = [
  "Santa Rosa de Copán",
  "Corquín, Copán",
  "Quimistán, Santa Bárbara",
  "San Marcos, Ocotepeque",
  "La Entrada, Copán",
  "La Esperanza, Intibucá",
  "No aplica",
];

const tipos = ["Denuncia", "Queja", "Reclamo", "Sugerencia"] as const;

const schema = z
  .object({
    nombre: z.string().trim().max(120).optional().or(z.literal("")),
    email: z.string().trim().email("Correo no válido").max(255).optional().or(z.literal("")),
    telefono: z.string().trim().max(30).optional().or(z.literal("")),
    sucursal: z.string().trim().max(80).optional().or(z.literal("")),
    tipo: z.enum(tipos),
    asunto: z.string().trim().min(2, "Indica un asunto").max(150),
    descripcion: z.string().trim().min(10, "Describe los hechos con más detalle").max(3000),
    anonima: z.boolean().optional(),
  })
  .refine((d) => d.anonima || (d.nombre && d.nombre.length >= 2), {
    path: ["nombre"],
    message: "Ingresa tu nombre o marca la opción anónima",
  });

type FormErrors = Partial<Record<keyof z.infer<typeof schema>, string>>;

type DenunciaPayload = z.infer<typeof schema> & { website: string };

async function sendDenunciaEmail(payload: DenunciaPayload) {
  const { error } = await supabase.functions.invoke("denuncia", { body: payload });
  if (!error) return;

  const response = await fetch("/api/denuncia", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let apiMessage = "";
    try {
      const data = await response.json();
      apiMessage = typeof data?.error === "string" ? data.error : "";
    } catch {
      apiMessage = "";
    }
    throw new Error(apiMessage || error.message || "No se pudo enviar la solicitud");
  }
}

function DenunciasInner() {
    const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [anonima, setAnonima] = useState(false);
  const [tipo, setTipo] = useState<(typeof tipos)[number]>("Queja");
  const [lastSentAt, setLastSentAt] = useState(0);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    if (Date.now() - lastSentAt < 15000) {
      setServerError("Por favor espera unos segundos antes de enviar otra solicitud.");
      return;
    }
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = Object.fromEntries(fd) as Record<string, string>;
    const parsed = schema.safeParse({ ...raw, anonima, tipo });
    if (!parsed.success) {
      const errs: FormErrors = {};
      for (const issue of parsed.error.issues) errs[issue.path[0] as keyof FormErrors] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await sendDenunciaEmail({
        nombre: parsed.data.nombre || "",
        email: parsed.data.email || "",
        telefono: parsed.data.telefono || "",
        sucursal: parsed.data.sucursal || "",
        tipo: parsed.data.tipo,
        asunto: parsed.data.asunto,
        descripcion: parsed.data.descripcion,
        anonima: !!parsed.data.anonima,
        website: (raw.website as string) || "",
      });
      setSent(true);
      setLastSentAt(Date.now());
      form.reset();
      setAnonima(false);
    } catch (err) {
      console.error(err);
      setServerError("No pudimos enviar tu solicitud. Intenta nuevamente más tarde.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -bottom-32 -right-32 size-[420px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Atención al usuario financiero</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl">
            Denuncias, Quejas y Reclamos
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Tu opinión nos ayuda a mejorar. Recibimos tu solicitud de manera confidencial y con seguimiento garantizado.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { icon: Shield, title: "Confidencial", text: "Tu información es tratada con estricta confidencialidad." },
              { icon: Lock, title: "Modo anónimo", text: "Puedes presentar tu denuncia sin proporcionar tus datos personales." },
              { icon: Eye, title: "Seguimiento", text: "Cada caso es revisado por el área de cumplimiento y atención al cliente." },
              { icon: MessageSquareWarning, title: "Tipos de solicitud", text: "Denuncia, queja, reclamo o sugerencia. Tú decides el canal." },
            ].map((c) => (
              <div key={c.title} className="flex gap-4 p-6 rounded-2xl border border-border bg-card hover:shadow-card transition">
                <div className="size-11 shrink-0 rounded-xl bg-primary/10 grid place-items-center">
                  <c.icon className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{c.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{c.text}</p>
                </div>
              </div>
            ))}

            <div className="p-6 rounded-2xl border border-border bg-muted/40 text-sm text-muted-foreground leading-relaxed">
              <p>
                Si tu reclamo no es resuelto satisfactoriamente, puedes acudir a la{" "}
                <a href="https://www.cnbs.gob.hn" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  Comisión Nacional de Bancos y Seguros (CNBS)
                </a>
                , entidad reguladora del sistema financiero en Honduras.
              </p>
            </div>
          </motion.aside>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={onSubmit}
            noValidate
            className="lg:col-span-3 rounded-3xl border border-border bg-card p-8 lg:p-10 shadow-card h-fit"
          >
            {sent ? (
              <div className="text-center py-12">
                <div className="size-16 mx-auto rounded-full bg-primary/10 grid place-items-center">
                  <CheckCircle2 className="size-8 text-primary" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-foreground">Solicitud recibida</h3>
                <p className="mt-2 text-muted-foreground">
                  Gracias por comunicarte con nosotros. Tu caso será revisado por el equipo correspondiente.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-input px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-5">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground">Tipo de solicitud <span className="text-[var(--cta)]">*</span></label>
                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {tipos.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTipo(t)}
                        className={`px-3 py-2.5 rounded-xl text-sm font-medium border transition ${
                          tipo === t
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-input text-foreground hover:bg-muted"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="sm:col-span-2 flex items-start gap-3 rounded-xl border border-border bg-muted/30 px-4 py-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={anonima}
                    onChange={(e) => setAnonima(e.target.checked)}
                    className="mt-1 accent-primary"
                  />
                  <span className="text-sm text-foreground">
                    Presentar esta solicitud de forma <strong>anónima</strong>. Tus datos personales no serán incluidos.
                  </span>
                </label>

                {!anonima && (
                  <>
                    <Field label="Nombre completo" name="nombre" error={errors.nombre} />
                    <Field label="Correo electrónico" name="email" type="email" error={errors.email} />
                    <Field label="Teléfono" name="telefono" placeholder="+504" error={errors.telefono} />
                  </>
                )}

                <div className={anonima ? "sm:col-span-2" : ""}>
                  <label className="text-sm font-medium text-foreground">Sucursal relacionada</label>
                  <select
                    name="sucursal"
                    defaultValue=""
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  >
                    <option value="">Selecciona una sucursal</option>
                    {sucursales.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <Field label="Asunto" name="asunto" placeholder="Resumen de tu solicitud" error={errors.asunto} required />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground">Descripción de los hechos <span className="text-[var(--cta)]">*</span></label>
                  <textarea
                    name="descripcion"
                    rows={6}
                    className={`mt-2 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 transition ${
                      errors.descripcion ? "border-[var(--cta)] focus:ring-[var(--cta)]/30" : "border-input focus:ring-primary/40"
                    }`}
                    placeholder="Describe lo ocurrido: fecha, lugar, personas involucradas y cualquier detalle relevante."
                  />
                  {errors.descripcion && <p className="mt-1.5 text-xs text-[var(--cta)]">{errors.descripcion}</p>}
                </div>

                {serverError && (
                  <div className="sm:col-span-2 flex items-start gap-2 rounded-xl border border-[var(--cta)]/30 bg-[var(--cta)]/5 px-4 py-3 text-sm text-[var(--cta)]">
                    <AlertCircle className="size-4 mt-0.5 shrink-0" /> {serverError}
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-cta inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (<><Loader2 className="size-4 animate-spin" /> Enviando…</>) : (<>Enviar solicitud <Send className="size-4" /></>)}
                  </button>
                </div>
              </div>
            )}
          </motion.form>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({
  label, name, placeholder, type = "text", error, required,
}: { label: string; name: string; placeholder?: string; type?: string; error?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-medium text-foreground">{label}{required && <span className="text-[var(--cta)]"> *</span>}</label>
      <input
        name={name} type={type} placeholder={placeholder}
        className={`mt-2 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 transition ${
          error ? "border-[var(--cta)] focus:ring-[var(--cta)]/30" : "border-input focus:ring-primary/40"
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-[var(--cta)]">{error}</p>}
    </div>
  );
}

export default function Denuncias() {
  return (
    <>
      <Helmet>
        <title>Denuncias, Quejas y Reclamos — Financiera CODIMERSA</title>
        <meta name="description" content="Canal oficial para presentar denuncias, quejas, reclamos o sugerencias. Confidencial y con opción anónima." />
        <meta property="og:title" content="Denuncias, Quejas y Reclamos — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/denuncias" />
        <link rel="canonical" href="https://codimersahn.com/denuncias" />
      </Helmet>
      <DenunciasInner />
    </>
  );
}
