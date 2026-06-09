import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  GraduationCap, BookOpen, PiggyBank, TrendingUp, ShieldCheck,
  Calculator, Lightbulb, ExternalLink, ArrowRight, PlayCircle, FileText,
  Lock, EyeOff, Smartphone, AlertTriangle, X,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const pilares = [
  { icon: PiggyBank, title: "Ahorro inteligente", desc: "Aprende a destinar un porcentaje fijo de tus ingresos antes de gastar." },
  { icon: Calculator, title: "Presupuesto personal", desc: "Organiza tus ingresos y egresos con la regla 50/30/20." },
  { icon: ShieldCheck, title: "Manejo del crédito", desc: "Usa el crédito como una herramienta, no como un ingreso adicional." },
  { icon: Lock, title: "Ciberseguridad financiera", desc: "Protege tu dinero y datos personales en el mundo digital." },
];

const articulos = [
  {
    icon: BookOpen,
    cat: "Guía",
    title: "¿Cómo elaborar tu primer presupuesto familiar?",
    desc: "Paso a paso para identificar tus gastos fijos, variables y fugas de dinero.",
    time: "5 min de lectura",
    content: [
      "Un presupuesto es la herramienta más sencilla y poderosa para tomar el control de tus finanzas. No se trata de prohibirte gastar, sino de saber exactamente a dónde va tu dinero.",
      "Paso 1 — Suma todos tus ingresos del mes (salario, negocios, remesas, etc.).",
      "Paso 2 — Lista tus gastos fijos: alquiler, servicios, transporte, educación, deudas.",
      "Paso 3 — Registra una semana tus gastos variables: comida fuera de casa, entretenimiento, antojos.",
      "Paso 4 — Identifica las 'fugas': pequeños gastos diarios que suman cantidades importantes al mes.",
      "Paso 5 — Asigna un monto máximo a cada categoría y revisa cada domingo cómo vas. Ajusta sin culpa.",
    ],
  },
  {
    icon: PiggyBank,
    cat: "Ahorro",
    title: "La regla del 10% para empezar a ahorrar",
    desc: "Una metodología simple que funciona incluso con ingresos variables.",
    time: "4 min de lectura",
    content: [
      "La regla del 10% dice: 'págate a ti primero el 10% de todo lo que ingresa antes de pagar cualquier otra cosa'.",
      "Apenas recibas tu salario, separa el 10% y muévelo a una cuenta de ahorro distinta a la que usas a diario. Si no lo ves, no lo gastas.",
      "Si el 10% te parece mucho, empieza con 5% y súbelo medio punto cada mes. Lo importante es la constancia, no el monto.",
      "Establece una meta clara: fondo de emergencia (3 a 6 meses de gastos), inicial para vivienda, capital de un negocio.",
      "Con depósitos a plazo fijo en CODIMERSA tu ahorro genera rendimientos competitivos mientras crece.",
    ],
  },
  {
    icon: ShieldCheck,
    cat: "Crédito",
    title: "Tu historial crediticio y por qué importa",
    desc: "Cómo construir un buen score y mantenerlo sano en el tiempo.",
    time: "6 min de lectura",
    content: [
      "Tu historial crediticio es tu 'reputación financiera'. Las financieras lo consultan en la Central de Información Crediticia de la CNBS para decidir si te prestan, cuánto y a qué tasa.",
      "Un buen historial te abre puertas: mejores tasas, montos más altos, aprobaciones más rápidas y menos requisitos.",
      "Para construirlo: paga puntualmente cada cuota, no uses más del 30% del límite de tus tarjetas, evita tener muchas solicitudes activas a la vez.",
      "Si tienes mal historial: ponte al día con las deudas vencidas, mantén pagos puntuales durante 12 a 24 meses y verás la mejora.",
      "Revisa tu historial al menos una vez al año para detectar errores o usos indebidos.",
    ],
  },
  {
    icon: TrendingUp,
    cat: "Inversión",
    title: "Diferencia entre ahorrar e invertir",
    desc: "Cuándo conviene un certificado a plazo vs una cuenta de ahorro.",
    time: "7 min de lectura",
    content: [
      "Ahorrar es guardar dinero para usarlo pronto y sin riesgo. Invertir es poner el dinero a trabajar para que crezca, asumiendo cierto riesgo.",
      "Una cuenta de ahorro te da liquidez inmediata pero rendimientos bajos. Es ideal para tu fondo de emergencia.",
      "Un depósito a plazo fijo te ofrece una tasa mayor a cambio de no tocar el dinero durante un periodo definido (3, 6, 12, 24 meses).",
      "Para metas a más de 5 años puedes considerar instrumentos con mayor rendimiento, siempre comparando en conoceycompara.cnbs.gob.hn.",
      "La regla práctica: dinero que necesitas en menos de 1 año → ahorro. Dinero para 1 a 5 años → plazo fijo. Más de 5 años → instrumentos de inversión.",
    ],
  },
  {
    icon: Calculator,
    cat: "Crédito",
    title: "¿Cuánta cuota mensual puedes asumir?",
    desc: "Aprende a calcular tu capacidad de endeudamiento sin comprometer tu liquidez.",
    time: "5 min de lectura",
    content: [
      "La regla de oro: la suma de todas tus cuotas mensuales (incluida la nueva) no debería superar el 35% de tus ingresos netos.",
      "Ejemplo: si ganas L. 20,000 al mes, tus cuotas totales no deberían pasar de L. 7,000.",
      "Antes de pedir un crédito, suma lo que ya pagas en tarjetas y otros préstamos. Resta eso del 35% y ese es el espacio real que tienes.",
      "Usa nuestro simulador para ver cuota, intereses y plazo antes de firmar nada. Saber el costo total te evita sorpresas.",
      "Recuerda dejar un colchón: si tu cuota te deja al límite, cualquier imprevisto se vuelve una crisis.",
    ],
  },
  {
    icon: Lightbulb,
    cat: "Tips",
    title: "10 hábitos financieros que cambian tu vida",
    desc: "Prácticas sencillas que aplicadas con constancia generan resultados reales.",
    time: "8 min de lectura",
    content: [
      "1. Revisa tus cuentas todos los lunes. Cinco minutos bastan.",
      "2. Págate a ti primero: el ahorro sale antes que cualquier gasto.",
      "3. Espera 24 horas antes de cualquier compra mayor a L. 1,000.",
      "4. Cocina en casa al menos cinco días a la semana.",
      "5. Cancela suscripciones que no usas (revisa cada 3 meses).",
      "6. Lleva almuerzo al trabajo: el ahorro mensual es importante.",
      "7. Compara precios y promociones antes de comprar algo no urgente.",
      "8. Negocia tarifas: cable, internet, seguros, todo es negociable.",
      "9. Aprende algo financiero nuevo cada semana (10 minutos).",
      "10. Habla de dinero con tu pareja o familia: lo que no se conversa se descontrola.",
    ],
  },
  {
    icon: Lock,
    cat: "Seguridad",
    title: "Protege tu dinero en línea: guía de ciberseguridad",
    desc: "Consejos prácticos para evitar fraudes, phishing y proteger tus cuentas bancarias.",
    time: "6 min de lectura",
    content: [
      "Nunca compartas tu PIN, contraseñas, códigos OTP o respuestas de seguridad. CODIMERSA jamás te los pedirá por WhatsApp, SMS, correo ni llamada.",
      "Usa contraseñas largas (mínimo 12 caracteres), únicas por cada servicio y activa la autenticación de dos factores siempre que sea posible.",
      "Antes de ingresar tus datos verifica que la URL del sitio sea la oficial y que tenga el candado de seguridad (HTTPS).",
      "Desconfía de mensajes urgentes que te piden 'verificar' o 'actualizar' tus datos. Es la táctica más común de phishing.",
      "No descargues apps financieras fuera de las tiendas oficiales (Play Store, App Store).",
      "Si pierdes tu teléfono o sospechas de un acceso indebido, contacta a tu sucursal de inmediato.",
    ],
  },
];

type Articulo = (typeof articulos)[number];

function EducacionInner() {
  const [openArticle, setOpenArticle] = useState<Articulo | null>(null);
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 size-[420px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-glow">
            <GraduationCap className="size-3.5" /> Educación financiera
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl text-balance">
            Aprende, decide y crece con tu dinero
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Contenido práctico para que tomes mejores decisiones financieras, ahorres con propósito y entiendas cómo funciona el crédito y la inversión.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://conoceycompara.cnbs.gob.hn"
              target="_blank" rel="noopener noreferrer"
              className="btn-cta inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              Conoce y Compara — CNBS <ExternalLink className="size-4" />
            </a>
            <Link to="/simulador" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold backdrop-blur-sm hover:bg-white/10 transition">
              Simular un crédito
            </Link>
          </div>
        </div>
      </section>

      {/* PILARES */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Pilares</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Cuatro pilares para una vida financiera saludable
            </h2>
          </motion.div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pilares.map((p, i) => (
              <motion.div
                key={p.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-2xl border border-border bg-card p-6 hover:shadow-elegant hover:-translate-y-1 transition-all"
              >
                <div className="size-12 rounded-xl bg-primary/10 grid place-items-center">
                  <p.icon className="size-6 text-primary" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICULOS */}
      <section className="bg-gradient-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Recursos</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Guías y consejos prácticos
            </h2>
            <p className="mt-3 text-muted-foreground">
              Material breve y aplicable al contexto hondureño.
            </p>
          </motion.div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articulos.map((a, i) => (
              <motion.article
                key={a.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-card p-7 hover:shadow-elegant hover:-translate-y-1 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="size-11 rounded-xl bg-primary/10 grid place-items-center">
                    <a.icon className="size-5 text-primary" />
                  </div>
                  <span className="rounded-full bg-[var(--cta)]/10 text-[var(--cta)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">{a.cat}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground leading-snug">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
                <div className="mt-5 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground inline-flex items-center gap-1.5"><FileText className="size-3.5" /> {a.time}</span>
                  <button
                    type="button"
                    onClick={() => setOpenArticle(a)}
                    className="text-primary font-semibold inline-flex items-center gap-1 link-hover-cta cursor-pointer"
                  >
                    Leer <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLE MODAL */}
      {openArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-title"
          onClick={() => setOpenArticle(null)}
          className="fixed inset-0 z-[60] bg-navy/70 backdrop-blur-sm grid place-items-center p-4 animate-in fade-in"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-card border border-border shadow-elegant"
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setOpenArticle(null)}
              className="absolute top-4 right-4 size-9 grid place-items-center rounded-full hover:bg-muted transition"
            >
              <X className="size-5" />
            </button>
            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-xl bg-primary/10 grid place-items-center">
                  <openArticle.icon className="size-6 text-primary" />
                </div>
                <span className="rounded-full bg-[var(--cta)]/10 text-[var(--cta)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                  {openArticle.cat}
                </span>
              </div>
              <h3 id="article-title" className="mt-5 text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                {openArticle.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground inline-flex items-center gap-1.5">
                <FileText className="size-3.5" /> {openArticle.time}
              </p>
              <div className="mt-6 space-y-4 text-[15px] text-foreground/90 leading-relaxed">
                {openArticle.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/simulador"
                  onClick={() => setOpenArticle(null)}
                  className="btn-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  <Calculator className="size-4" /> Probar el simulador
                </Link>
                <button
                  type="button"
                  onClick={() => setOpenArticle(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-input px-5 py-3 text-sm font-semibold hover:bg-muted transition"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* CIBERSEGURIDAD */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cta)]">Ciberseguridad</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Protege tu dinero y tu información
            </h2>
            <p className="mt-3 text-muted-foreground">
              En un mundo cada vez más digital, la seguridad de tus operaciones financieras es tan importante como ahorrar.
            </p>
          </motion.div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Lock, title: "Contraseñas seguras", desc: "Usa contraseñas largas, únicas y activa la autenticación de dos factores en todos tus servicios financieros." },
              { icon: EyeOff, title: "No compartas datos", desc: "Financiera CODIMERSA nunca te pedirá claves, PIN o códigos por WhatsApp, SMS o correo. Desconfía siempre." },
              { icon: Smartphone, title: "Verifica el sitio web", desc: "Antes de operar, confirma que la URL sea la oficial. Busca el candado de seguridad (HTTPS) en el navegador." },
              { icon: AlertTriangle, title: "Reporta lo sospechoso", desc: "Si recibes mensajes o llamadas extrañas, repórtalas inmediatamente a nuestras oficinas. Tu alerta nos protege a todos." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-2xl border border-border bg-card p-6 hover:shadow-elegant hover:-translate-y-1 transition-all"
              >
                <div className="size-12 rounded-xl bg-[var(--cta)]/10 grid place-items-center">
                  <item.icon className="size-6 text-[var(--cta)]" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            {...fadeUp}
            className="mt-12 rounded-2xl border border-[var(--cta)]/20 bg-[var(--cta)]/5 p-8 sm:p-10"
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0 size-10 rounded-full bg-[var(--cta)]/15 grid place-items-center">
                <AlertTriangle className="size-5 text-[var(--cta)]" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground">Recuerda siempre</h4>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>• Nunca des clic en enlaces sospechosos que lleguen por correo o mensajes de texto.</li>
                  <li>• No instales aplicaciones de financiamiento que no provengan de tiendas oficiales.</li>
                  <li>• Mantén actualizado el software de tu teléfono y computadora.</li>
                  <li>• Cierra sesión siempre que termines de usar nuestros servicios digitales.</li>
                  <li>• Reporta cualquier actividad sospechosa llamando directamente a nuestras sucursales.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CNBS BANNER */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl bg-gradient-hero text-white p-10 sm:p-14 shadow-elegant"
          >
            <div className="absolute -top-24 -right-24 size-80 rounded-full bg-primary-glow/40 blur-3xl" />
            <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">CNBS</span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-bold">Compara productos financieros de Honduras</h3>
                <p className="mt-3 text-white/80 max-w-xl">
                  La Comisión Nacional de Bancos y Seguros pone a tu disposición una plataforma oficial para comparar tasas, comisiones y condiciones de productos financieros.
                </p>
              </div>
              <a
                href="https://conoceycompara.cnbs.gob.hn"
                target="_blank" rel="noopener noreferrer"
                className="btn-cta inline-flex items-center gap-2 rounded-full px-6 py-4 text-sm font-semibold whitespace-nowrap"
              >
                <PlayCircle className="size-4" /> Conoce y Compara — CNBS
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default function Educacion() {
  return (
    <>
      <Helmet>
        <title>Educación Financiera — Financiera CODIMERSA</title>
        <meta name="description" content="Recursos, guías y consejos prácticos para tomar mejores decisiones financieras en Honduras." />
        <meta property="og:title" content="Educación Financiera — CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/educacion" />
        <link rel="canonical" href="https://codimersahn.com/educacion" />
      </Helmet>
      <EducacionInner />
    </>
  );
}
