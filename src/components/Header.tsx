import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Calculator } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo-codimersa.png";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/servicios", label: "Servicios" },
  { to: "/educacion", label: "Educación" },
  { to: "/noticias", label: "Noticias" },
  { to: "/activos-en-venta", label: "En Venta" },
  { to: "/sucursales", label: "Sucursales" },
  { to: "/contacto", label: "Contáctanos" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-border shadow-card" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <img src={logo} alt="CODIMERSA" className="size-10 object-contain" />
          <div className="leading-tight">
            <div className="font-semibold text-foreground text-[15px] tracking-wide">CODIMERSA</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Financiera</div>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-0.5">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 text-sm font-medium text-foreground/80 rounded-md transition-colors link-hover-cta"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/simulador"
            aria-label="Simulador de crédito"
            title="Simulador de crédito"
            className="ml-1 inline-flex items-center justify-center size-9 rounded-full text-primary hover:bg-primary/10 transition"
          >
            <Calculator className="size-5" />
          </Link>
        </nav>

        <div className="hidden xl:flex items-center gap-2">
          <Link
            to="/contacto"
            className="btn-cta inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold"
          >
            Solicitar Información
          </Link>
        </div>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="xl:hidden p-2 rounded-md text-foreground hover:bg-muted"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="xl:hidden glass border-t border-border"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg text-foreground hover:bg-muted text-sm font-medium"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/simulador"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg text-foreground hover:bg-muted text-sm font-medium inline-flex items-center gap-2"
              >
                <Calculator className="size-4" /> Simulador
              </Link>
              <Link
                to="/contacto"
                onClick={() => setOpen(false)}
                className="btn-cta inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold"
              >
                Solicitar Información
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
