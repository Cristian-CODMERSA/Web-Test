import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2, Home, Car, MapPin, Search, Filter, BadgeCheck, MessageCircle, Phone,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const WHATSAPP = "50426621250";

type Tipo = "Casa" | "Terreno" | "Local" | "Vehículo";

const activos: {
  id: string; tipo: Tipo; titulo: string; ciudad: string;
  precio: number; area: string; ref: string;
}[] = [
  // { id: "A-101", tipo: "Casa", titulo: "Casa residencial 3 habitaciones", ciudad: "Santa Rosa de Copán", precio: 1850000, area: "180 m²", ref: "Lote 12, Col. Las Mercedes" },
  // { id: "A-102", tipo: "Terreno", titulo: "Terreno agrícola con acceso", ciudad: "Corquín, Copán", precio: 950000, area: "2 mz", ref: "Aldea El Naranjo" },
  // { id: "A-103", tipo: "Local", titulo: "Local comercial en zona céntrica", ciudad: "La Entrada, Copán", precio: 2200000, area: "120 m²", ref: "Avenida principal" },
  // { id: "A-104", tipo: "Vehículo", titulo: "Pickup 4x4 doble cabina", ciudad: "Santa Rosa de Copán", precio: 285000, area: "Modelo 2018", ref: "Placa C-XXXX" },
  // { id: "A-105", tipo: "Casa", titulo: "Casa de campo con terreno", ciudad: "La Esperanza, Intibucá", precio: 1450000, area: "240 m²", ref: "Salida a Yamaranguila" },
  // { id: "A-106", tipo: "Terreno", titulo: "Terreno urbanizable", ciudad: "San Marcos, Ocotepeque", precio: 680000, area: "1,500 m²", ref: "Sector residencial" },
  // { id: "A-107", tipo: "Local", titulo: "Bodega industrial", ciudad: "Quimistán, Santa Bárbara", precio: 1750000, area: "320 m²", ref: "Bulevar industrial" },
  // { id: "A-108", tipo: "Vehículo", titulo: "Camión liviano de carga", ciudad: "Santa Rosa de Copán", precio: 320000, area: "Modelo 2020", ref: "Placa C-YYYY" },
];

const fmt = (n: number) =>
  new Intl.NumberFormat("es-HN", { style: "currency", currency: "HNL", maximumFractionDigits: 0 }).format(n);

const tipoIcon: Record<Tipo, typeof Home> = {
  Casa: Home, Terreno: MapPin, Local: Building2, Vehículo: Car,
};

const tipoColor: Record<Tipo, string> = {
  Casa: "bg-primary/10 text-primary",
  Terreno: "bg-emerald-500/10 text-emerald-700",
  Local: "bg-amber-500/10 text-amber-700",
  Vehículo: "bg-[var(--cta)]/10 text-[var(--cta)]",
};

function ActivosEnVentaInner() {
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState<Tipo | "Todos">("Todos");

  const filtered = useMemo(() => {
    return activos.filter((a) => {
      const tipoOk = tipo === "Todos" || a.tipo === tipo;
      const text = `${a.titulo} ${a.ciudad} ${a.ref}`.toLowerCase();
      const qOk = q.trim() === "" || text.includes(q.toLowerCase());
      return tipoOk && qOk;
    });
  }, [q, tipo]);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -bottom-32 -right-32 size-[420px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Activos eventuales</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl text-balance">
            Activos eventuales en venta
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Bienes inmuebles y vehículos disponibles bajo condiciones especiales. Consulta el catálogo y contáctanos para más información.
          </p>
        </div>
      </section>

      {/* FILTROS + CATALOGO */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Toolbar */}
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between mb-10">
            <div className="relative w-full lg:max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar por ciudad o descripción…"
                className="w-full rounded-full border border-input bg-background pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto -mx-1 px-1">
              <Filter className="size-4 text-muted-foreground shrink-0" />
              {(["Todos", "Casa", "Terreno", "Local", "Vehículo"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTipo(t)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors border ${
                    tipo === t
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-foreground/80 border-border hover:bg-muted"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">No se encontraron activos con esos filtros.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((a, i) => {
                const Icon = tipoIcon[a.tipo];
                return (
                  <motion.article
                    key={a.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, delay: i * 0.04 }}
                    className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 transition-all"
                  >
                    <div className="relative aspect-[16/10] bg-gradient-to-br from-secondary to-muted grid place-items-center overflow-hidden">
                      <Icon className="size-16 text-primary/40 group-hover:scale-110 transition-transform" />
                      <span className={`absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${tipoColor[a.tipo]}`}>
                        <Icon className="size-3" /> {a.tipo}
                      </span>
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-background/90 text-foreground px-2.5 py-1 text-[10px] font-bold tracking-wider">
                        REF {a.id}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-foreground leading-snug">{a.titulo}</h3>
                      <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="size-3.5" /> {a.ciudad}
                      </div>
                      <div className="mt-4 flex items-end justify-between">
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">Precio referencial</div>
                          <div className="text-xl font-extrabold text-navy">{fmt(a.precio)}</div>
                        </div>
                        <div className="text-right text-xs text-muted-foreground">
                          <div>{a.area}</div>
                          <div>{a.ref}</div>
                        </div>
                      </div>
                      <div className="mt-5 flex gap-2">
                        <a
                          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, me interesa el activo ${a.id} - ${a.titulo} (${a.ciudad}).`)}`}
                          target="_blank" rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-4 py-2.5 text-xs font-semibold hover:brightness-110 transition"
                        >
                          <MessageCircle className="size-3.5" /> WhatsApp
                        </a>
                        <a
                          href="tel:+50426621250"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-input px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-muted transition"
                        >
                          <Phone className="size-3.5" /> Llamar
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          <p className="mt-10 text-center text-xs text-muted-foreground inline-flex items-center justify-center gap-2 w-full">
            <BadgeCheck className="size-4 text-primary" />
            Precios referenciales sujetos a evaluación. Los activos pueden requerir trámites legales adicionales.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}

export default function ActivosEnVenta() {
  return (
    <>
      <Helmet>
        <title>Activos eventuales en venta — Financiera CODIMERSA</title>
        <meta name="description" content="Consulta los bienes y activos eventuales disponibles en venta de Financiera CODIMERSA." />
        <meta property="og:title" content="Activos en venta — CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/activos-en-venta" />
        <link rel="canonical" href="https://codimersahn.com/activos-en-venta" />
      </Helmet>
      <ActivosEnVentaInner />
    </>
  );
}
