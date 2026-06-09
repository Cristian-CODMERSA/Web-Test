import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Star } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const HOURS = "Lun – Vie: 8:30 am – 4:30 pm · Sáb: 8:30 am – 12:00 pm · Dom: cerrado";

const sucursales = [
  {
    city: "Santa Rosa de Copán",
    main: true,
    addr: "Barrio Mercedes, Cuarta Avenida, Edificio CODIMERSA, Segunda Planta",
    phone: "+504 2662-1250",
    lat: 14.766813275341105, lng: -88.77610094574531,
  },
  {
    city: "Corquín, Copán",
    addr: "Centro de Corquín, Copán",
    phone: "+504 3371-5133",
    lat: 14.565421793841738, lng: -88.873406067773,
  },
  {
    city: "Quimistán, Santa Bárbara",
    addr: "Centro de Quimistán, Santa Bárbara",
    phone: "+504 3259-6452",
    lat: 15.347341116401628, lng: -88.40262414226899,
  },
  {
    city: "San Marcos, Ocotepeque",
    addr: "Centro de San Marcos, Ocotepeque",
    phone: "+504 3257-2851",
    lat: 14.408767993764467, lng: -88.95405106550606,
  },
  {
    city: "La Entrada, Copán",
    addr: "Centro de La Entrada, Copán",
    phone: "+504 3256-6803",
    lat: 15.061041182664955, lng: -88.75569361446756,
  },
  {
    city: "La Esperanza, Intibucá",
    addr: "Centro de La Esperanza, Intibucá",
    phone: "+504 8862-2137",
    lat: 14.305377706876309, lng: -88.17493712991089,
  },
];

function SucursalesInner() {
  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -bottom-32 -left-32 size-[400px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Sucursales</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl">
            Estamos cerca de ti en el occidente de Honduras
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Visita cualquiera de nuestras 6 sucursales y recibe atención personalizada.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-white/80">
            <Clock className="size-4" /> {HOURS}
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sucursales.map((s, i) => {
            const q = `${s.lat},${s.lng}`;
            return (
              <motion.article
                key={s.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 transition-all"
              >
                <div className="aspect-[16/9] bg-muted relative overflow-hidden">
                  <iframe
                    title={`Mapa ${s.city}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps?q=${q}&z=16&output=embed`}
                    className="absolute inset-0 w-full h-full border-0 grayscale-[20%] group-hover:grayscale-0 transition"
                  />
                  {s.main && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[var(--cta)] text-white px-3 py-1 text-[11px] font-bold shadow-elegant">
                      <Star className="size-3" /> Oficina principal
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-primary/10 grid place-items-center">
                      <MapPin className="size-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{s.city}</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{s.addr}</p>
                  <div className="mt-4 space-y-2 text-sm text-foreground/80">
                    <div className="flex items-center gap-2"><Phone className="size-4 text-primary" /><span>{s.phone}</span></div>
                    <div className="flex items-center gap-2"><Clock className="size-4 text-primary" /><span>Lun-Vie 8:30-16:30 · Sáb 8:30-12:00</span></div>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${q}`}
                    target="_blank" rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary link-hover-cta"
                  >
                    Cómo llegar →
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}

export default function Sucursales() {
  return (
    <>
      <Helmet>
        <title>Sucursales — Financiera CODIMERSA</title>
        <meta name="description" content="Encuentra la sucursal de Financiera CODIMERSA más cercana a ti en Honduras." />
        <meta property="og:title" content="Sucursales — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/sucursales" />
        <link rel="canonical" href="https://codimersahn.com/sucursales" />
      </Helmet>
      <SucursalesInner />
    </>
  );
}
