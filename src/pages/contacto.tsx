import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageCircle, Clock, Loader2, AlertCircle, ShieldAlert } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { supabase } from "@/integrations/supabase/client";

const WHATSAPP_NUMBER = "50489789900";
const MAIN_COORDS = "14.766813275341105,-88.77610094574531";

const phones = [
  { city: "Santa Rosa de Copán", phone: "+504 2662-1250" },
  { city: "Corquín, Copán", phone: "+504 3371-5133" },
  { city: "La Esperanza, Intibucá", phone: "+504 8862-2137" },
  { city: "San Marcos, Ocotepeque", phone: "+504 3257-2851" },
  { city: "Quimistán, Santa Bárbara", phone: "+504 3259-6452" },
  { city: "La Entrada, Copán", phone: "+504 3256-6803" },
];

const schema = z.object({
  nombre: z.string().trim().min(2, "Ingresa tu nombre").max(80),
  apellido: z.string().trim().max(80).optional().or(z.literal("")),
  email: z.string().trim().email("Correo no válido").max(255),
  telefono: z.string().trim().max(30).optional().or(z.literal("")),
  asunto: z.string().trim().min(2, "Ingresa un asunto").max(120),
  mensaje: z.string().trim().min(5, "Cuéntanos un poco más").max(2000),
});

type FormErrors = Partial<Record<keyof z.infer<typeof schema>, string>>;

type ContactPayload = z.infer<typeof schema> & { website: string };

async function sendContactEmail(payload: ContactPayload) {
  const { error } = await supabase.functions.invoke("contacto", { body: payload });
  if (!error) return;

  const response = await fetch("/api/contacto", {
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
    throw new Error(apiMessage || error.message || "No se pudo enviar el mensaje");
  }
}

function ContactoInner() {
    const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [lastSentAt, setLastSentAt] = useState(0);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    if (Date.now() - lastSentAt < 15000) {
      setServerError("Por favor espera unos segundos antes de enviar otro mensaje.");
      return;
    }
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: FormErrors = {};
      for (const issue of parsed.error.issues) errs[issue.path[0] as keyof FormErrors] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await sendContactEmail({
        nombre: parsed.data.nombre,
        apellido: parsed.data.apellido || "",
        email: parsed.data.email,
        telefono: parsed.data.telefono || "",
        asunto: parsed.data.asunto,
        mensaje: parsed.data.mensaje,
        website: (data.website as string) || "",
      });
      setSent(true);
      setLastSentAt(Date.now());
      form.reset();
    } catch (err) {
      console.error(err);
      setServerError("No pudimos enviar tu mensaje. Intenta nuevamente o escríbenos por WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero más información")}`;

  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -bottom-32 -right-32 size-[400px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Contáctanos</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl">
            Hablemos sobre tus metas financieras
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Nuestro equipo está listo para asesorarte. Completa el formulario o escríbenos por WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/denuncias"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold backdrop-blur-sm hover:bg-white/10 transition"
            >
              <ShieldAlert className="size-4" /> Denuncias, quejas y reclamos
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="flex gap-4 p-6 rounded-2xl border border-border bg-card hover:shadow-card transition">
              <div className="size-11 shrink-0 rounded-xl bg-primary/10 grid place-items-center">
                <MapPin className="size-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Oficina principal</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Barrio Mercedes, Cuarta Avenida, Edificio CODIMERSA, Segunda Planta, Santa Rosa de Copán, Honduras
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-2xl border border-border bg-card hover:shadow-card transition">
              <div className="size-11 shrink-0 rounded-xl bg-primary/10 grid place-items-center">
                <Mail className="size-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Correo</h3>
                <p className="text-sm text-muted-foreground mt-1">contacto@codimersahn.com</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-2xl border border-border bg-card hover:shadow-card transition">
              <div className="size-11 shrink-0 rounded-xl bg-primary/10 grid place-items-center">
                <Clock className="size-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Horarios de atención</h3>
                <ul className="text-sm text-muted-foreground mt-1 space-y-0.5">
                  <li>Lun – Vie: 8:30 am – 4:30 pm</li>
                  <li>Sábado: 8:30 am – 12:00 pm</li>
                  <li>Domingo: cerrado</li>
                </ul>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-11 shrink-0 rounded-xl bg-primary/10 grid place-items-center">
                  <Phone className="size-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Teléfonos por sucursal</h3>
              </div>
              <ul className="grid sm:grid-cols-2 gap-y-2 gap-x-4 text-sm">
                {phones.map((p) => (
                  <li key={p.city} className="flex flex-col">
                    <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{p.city}</span>
                    <a href={`tel:${p.phone.replace(/[^\d+]/g, "")}`} className="text-foreground font-medium hover:text-primary transition">
                      {p.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={waHref}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-white px-5 py-4 font-semibold shadow-elegant hover:brightness-110 transition"
            >
              <MessageCircle className="size-5" /> Chatea por WhatsApp
            </a>

            <div className="rounded-2xl overflow-hidden border border-border aspect-[4/3]">
              <iframe
                title="Ubicación oficina principal Santa Rosa de Copán"
                src={`https://www.google.com/maps?q=${MAIN_COORDS}&z=17&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={onSubmit}
            noValidate
            className="lg:col-span-3 rounded-3xl border border-border bg-card p-8 lg:p-10 shadow-card h-fit"
          >
            {sent ? (
              <div className="text-center py-12">
                <div className="size-16 mx-auto rounded-full bg-primary/10 grid place-items-center">
                  <CheckCircle2 className="size-8 text-primary" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-foreground">¡Gracias por contactarnos!</h3>
                <p className="mt-2 text-muted-foreground">Hemos recibido tu mensaje. Un asesor te contactará pronto.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-input px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-5">
                {/* honeypot */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <FormField label="Nombre completo" name="nombre" placeholder="Tu nombre" error={errors.nombre} required />
                <FormField label="Apellido" name="apellido" placeholder="Tu apellido" error={errors.apellido} />
                <FormField label="Correo electrónico" name="email" type="email" placeholder="tu@correo.com" error={errors.email} required />
                <FormField label="Teléfono" name="telefono" placeholder="+504" error={errors.telefono} />

                <div className="sm:col-span-2">
                  <FormField label="Asunto" name="asunto" placeholder="¿Sobre qué quieres consultarnos?" error={errors.asunto} required />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground">Mensaje <span className="text-[var(--cta)]">*</span></label>
                  <textarea
                    name="mensaje"
                    rows={5}
                    className={`mt-2 w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 transition ${
                      errors.mensaje ? "border-[var(--cta)] focus:ring-[var(--cta)]/30" : "border-input focus:ring-primary/40"
                    }`}
                    placeholder="¿Cómo podemos ayudarte?"
                  />
                  {errors.mensaje && <p className="mt-1.5 text-xs text-[var(--cta)]">{errors.mensaje}</p>}
                </div>

                {serverError && (
                  <div className="sm:col-span-2 flex items-start gap-2 rounded-xl border border-[var(--cta)]/30 bg-[var(--cta)]/5 px-4 py-3 text-sm text-[var(--cta)]">
                    <AlertCircle className="size-4 mt-0.5 shrink-0" /> {serverError}
                  </div>
                )}

                <div className="sm:col-span-2 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-cta inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (<><Loader2 className="size-4 animate-spin" /> Enviando…</>) : (<>Enviar mensaje <Send className="size-4" /></>)}
                  </button>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-input px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-muted transition">
                    <MessageCircle className="size-4" /> WhatsApp
                  </a>
                </div>
              </div>
            )}
          </motion.form>
        </div>
      </section>
    </SiteLayout>
  );
}

function FormField({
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

export default function Contacto() {
  return (
    <>
      <Helmet>
        <title>Contáctanos — Financiera CODIMERSA</title>
        <meta name="description" content="Contáctanos para más información sobre nuestros servicios financieros en Honduras." />
        <meta property="og:title" content="Contáctanos — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/contacto" />
        <link rel="canonical" href="https://codimersahn.com/contacto" />
      </Helmet>
      <ContactoInner />
    </>
  );
}
