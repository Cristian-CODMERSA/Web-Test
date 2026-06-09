import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Linkedin, MessageCircle, FileText } from "lucide-react";
import logo from "@/assets/logo-codimersa.png";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="size-10 rounded-xl bg-white grid place-items-center p-1">
              <img src={logo} alt="CODIMERSA" className="size-full object-contain" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-[15px] tracking-wide">CODIMERSA</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">Financiera</div>
            </div>
          </div>
          <p className="text-sm text-white/70 max-w-xs italic">
            "Soluciones inmediatas y seguras para su inversión."
          </p>
          <a
            href="https://wa.me/50489789900?text=Hola,%20quiero%20más%20información"
            target="_blank" rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#25D366] transition px-3.5 py-2 text-xs font-semibold"
          >
            <MessageCircle className="size-3.5" /> Escríbenos por WhatsApp
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-white">Navegación</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/nosotros" className="transition-colors hover:text-[var(--cta)]">Nosotros</Link></li>
            <li><Link to="/servicios" className="transition-colors hover:text-[var(--cta)]">Servicios</Link></li>
            <li><Link to="/simulador" className="transition-colors hover:text-[var(--cta)]">Simulador</Link></li>
            <li><Link to="/educacion" className="transition-colors hover:text-[var(--cta)]">Educación financiera</Link></li>
            <li><Link to="/noticias" className="transition-colors hover:text-[var(--cta)]">Noticias y publicaciones</Link></li>
            <li><Link to="/activos-en-venta" className="transition-colors hover:text-[var(--cta)]">En Venta</Link></li>
            <li><Link to="/estados-financieros" className="transition-colors hover:text-[var(--cta)]">Estados financieros</Link></li>
            <li><Link to="/sucursales" className="transition-colors hover:text-[var(--cta)]">Sucursales</Link></li>
            <li><Link to="/faq" className="transition-colors hover:text-[var(--cta)]">Preguntas frecuentes</Link></li>
            <li><Link to="/contacto" className="transition-colors hover:text-[var(--cta)]">Contáctanos</Link></li>
            <li><Link to="/denuncias" className="transition-colors hover:text-[var(--cta)]">Denuncias, quejas y reclamos</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-white">Servicios</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/servicios" className="transition-colors hover:text-[var(--cta)]">Préstamos BANHPROVI</Link></li>
            <li><Link to="/servicios" className="transition-colors hover:text-[var(--cta)]">Préstamos con fondos propios</Link></li>
            <li><Link to="/servicios" className="transition-colors hover:text-[var(--cta)]">Préstamos RAP</Link></li>
            <li><Link to="/servicios" className="transition-colors hover:text-[var(--cta)]">Depósitos a Plazo Fijo</Link></li>
            <li><Link to="/servicios" className="transition-colors hover:text-[var(--cta)]">Préstamos de consumo</Link></li>
            <li><Link to="/servicios" className="transition-colors hover:text-[var(--cta)]">Créditos comerciales</Link></li>
          </ul>
          <a
            href="https://conoceycompara.cnbs.gob.hn"
            target="_blank" rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-[var(--cta)] transition"
          >
            <FileText className="size-3.5" /> Conoce y Compara — CNBS
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-white">Contacto</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2"><Phone className="size-4 mt-0.5 shrink-0" /><span>+504 2662-1250 (Santa Rosa)</span></li>
            <li className="flex items-start gap-2"><Mail className="size-4 mt-0.5 shrink-0" /><span>contacto@codimersahn.com</span></li>
            <li className="flex items-start gap-2"><MapPin className="size-4 mt-0.5 shrink-0" /><span>Barrio Mercedes, 4a Avenida, Edificio CODIMERSA, 2da Planta, Santa Rosa de Copán</span></li>
            <li className="flex items-start gap-2"><Clock className="size-4 mt-0.5 shrink-0" /><span>Lun – Vie 8:30 am – 4:30 pm<br/>Sáb 8:30 am – 12:00 pm<br/>Domingo cerrado</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-white">Síguenos</h4>
          <div className="flex gap-3">
            <a href="https://www.facebook.com/financieracodimersasrc" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="size-10 grid place-items-center rounded-full bg-white/10 hover:bg-[var(--cta)] transition"><Facebook className="size-4" /></a>
            <a href="https://www.facebook.com/financieracodimersasrc" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="size-10 grid place-items-center rounded-full bg-white/10 hover:bg-[var(--cta)] transition"><Instagram className="size-4" /></a>
            <a href="https://www.facebook.com/financieracodimersasrc" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="size-10 grid place-items-center rounded-full bg-white/10 hover:bg-[var(--cta)] transition"><Linkedin className="size-4" /></a>
          </div>
          <p className="mt-3 text-xs text-white/60">
            facebook.com/<span className="text-white/80">financieracodimersasrc</span>
          </p>
          <div className="mt-6 text-xs text-white/60 space-y-1">
            <p><Link to="/aviso-privacidad" className="hover:text-white">Aviso de privacidad</Link></p>
            <p><Link to="/terminos-condiciones" className="hover:text-white">Términos y condiciones</Link></p>
            <p><Link to="/politica-cookies" className="hover:text-white">Política de cookies</Link></p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Financiera CODIMERSA. Todos los derechos reservados.</p>
          <p>Supervisada por la CNBS — Comisión Nacional de Bancos y Seguros de Honduras.</p>
        </div>
      </div>
    </footer>
  );
}
