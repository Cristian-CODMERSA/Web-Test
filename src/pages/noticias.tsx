import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Newspaper, Calendar, ArrowRight, Megaphone, Tag } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

// Para añadir imagen a una noticia: coloca el archivo en /public/news/<archivo>
// y pon su ruta en `image`. Si no hay imagen se muestra un degradado corporativo.
type Noticia = { cat: string; date: string; title: string; excerpt: string; image?: string };

const noticias: Noticia[] = [
  {
    cat: "Aniversario",
    date: "16 de mayo de 2026",
    title: "CODIMERSA celebra 31 años acompañando al occidente de Honduras",
    excerpt:
      "Tres décadas brindando soluciones financieras seguras, ágiles y accesibles para personas y empresas hondureñas. Gracias a la confianza de nuestros clientes seguimos creciendo con responsabilidad.",
     image: "/news/31-aniversario.png", 
  },
  {
    cat: "Comunicado",
    date: "Vigente",
    title: "Tasas competitivas en depósitos a plazo fijo",
    excerpt:
      "Conoce nuestras tasas vigentes para certificados a plazo desde 3 hasta 24 meses. Haz crecer tu dinero con la seguridad de una institución supervisada por la CNBS.",
    image: "/news/Deposito-plazo.jpg", 
  },
  {
    cat: "Educación",
    date: "Actualizado",
    title: "Alerta: nuevas modalidades de fraude digital",
    excerpt:
      "Recuerda que CODIMERSA nunca te pedirá depositos ni transferencias, no se otorgan créditos en línea, SMS o correo. Aprende a identificar intentos de phishing y protege tu dinero.",
    image: "/news/Fraudes.png", 
  },
  {
    cat: "Producto",
    date: "Vigente",
    title: "Financiamiento BANHPROVI disponible en todas las sucursales",
    excerpt:
      "Accede a créditos con condiciones preferenciales para vivienda y sectores productivos. Visita nuestras seis sucursales y conoce los requisitos.",
  },
  {
    cat: "Comunicado",
    date: "Permanente",
    title: "Horarios de atención al cliente",
    excerpt:
      "Lunes a viernes de 8:30 am a 4:30 pm. Sábados de 8:30 am a 12:00 pm. Domingos cerrado. Te atendemos en Santa Rosa de Copán, Corquín, La Entrada, Quimistán, La Esperanza y San Marcos.",
    //  
  },
  {
    cat: "Activos en venta",
    date: "Actualizado",
    title: "Nuevas oportunidades en activos eventuales",
    excerpt:
      "Conoce el catálogo actualizado de casas, terrenos, locales y vehículos disponibles con condiciones especiales.",
  },
];

function NoticiasInner() {
  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 size-[420px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-glow">
            <Newspaper className="size-3.5" /> Noticias y publicaciones
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl text-balance">
            Lo último de CODIMERSA
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Comunicados, novedades, alertas y publicaciones oficiales de Financiera CODIMERSA.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {noticias.map((n, i) => (
              <motion.article
                key={n.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 transition-all flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-gradient-primary relative">
                  {n.image ? (
                    <img
                      src={n.image}
                      alt={n.title}
                      loading="lazy"
                      className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center text-white/80">
                      <Newspaper className="size-12" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cta)]/10 text-[var(--cta)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                      <Tag className="size-3" /> {n.cat}
                    </span>
                    <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5" /> {n.date}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground leading-snug">{n.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{n.excerpt}</p>
                  <Link
                    to="/contacto"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary link-hover-cta self-start"
                  >
                    Más información <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            {...fadeUp}
            className="mt-14 rounded-3xl border border-border bg-gradient-subtle p-8 sm:p-10 grid md:grid-cols-[auto_1fr_auto] gap-6 items-center"
          >
            <div className="size-14 rounded-2xl bg-gradient-primary grid place-items-center shadow-elegant">
              <Megaphone className="size-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Síguenos en Facebook</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Publicamos novedades, promociones y alertas diariamente en nuestra página oficial.
              </p>
            </div>
            <a
              href="https://www.facebook.com/financieracodimersasrc"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold whitespace-nowrap"
            >
              Ir a Facebook <ArrowRight className="size-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default function Noticias() {
  return (
    <>
      <Helmet>
        <title>Noticias y publicaciones — Financiera CODIMERSA</title>
        <meta name="description" content="Mantente al día con las novedades, comunicados y publicaciones oficiales de Financiera CODIMERSA." />
        <meta property="og:title" content="Noticias — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/noticias" />
        <link rel="canonical" href="https://codimersahn.com/noticias" />
      </Helmet>
      <NoticiasInner />
    </>
  );
}
