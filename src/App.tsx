import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/index";
import ActivosEnVenta from "./pages/activos-en-venta";
import AvisoPrivacidad from "./pages/aviso-privacidad";
import Contacto from "./pages/contacto";
import Denuncias from "./pages/denuncias";
import Educacion from "./pages/educacion";
import EstadosFinancieros from "./pages/estados-financieros";
import Faq from "./pages/faq";
import Nosotros from "./pages/nosotros";
import Noticias from "./pages/noticias";
import PoliticaCookies from "./pages/politica-cookies";
import Servicios from "./pages/servicios";
import Simulador from "./pages/simulador";
import Sucursales from "./pages/sucursales";
import TerminosCondiciones from "./pages/terminos-condiciones";
import NotFound from "./pages/not-found";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/activos-en-venta" element={<ActivosEnVenta />} />
        <Route path="/aviso-privacidad" element={<AvisoPrivacidad />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/denuncias" element={<Denuncias />} />
        <Route path="/educacion" element={<Educacion />} />
        <Route path="/estados-financieros" element={<EstadosFinancieros />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/politica-cookies" element={<PoliticaCookies />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/simulador" element={<Simulador />} />
        <Route path="/sucursales" element={<Sucursales />} />
        <Route path="/terminos-condiciones" element={<TerminosCondiciones />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
