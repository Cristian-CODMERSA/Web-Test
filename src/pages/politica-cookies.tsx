import { Helmet } from "react-helmet-async";
import { LegalPage } from "@/components/LegalPage";

function PoliticaCookiesInner() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Política de Cookies"
      intro="Esta política explica qué son las cookies, cuáles utiliza el sitio web de Financiera CODIMERSA y cómo puede gestionarlas desde su navegador."
      updated="Mayo 2026"
      sections={[
        {
          t: "¿Qué son las cookies?",
          p: [
            "Las cookies son pequeños archivos de texto que un sitio web guarda en su dispositivo cuando lo visita. Sirven para recordar su preferencia, mejorar la experiencia de navegación y obtener información estadística.",
          ],
        },
        {
          t: "Tipos de cookies que utilizamos",
          p: [
            [
              "Cookies estrictamente necesarias: permiten el correcto funcionamiento del sitio y no pueden desactivarse.",
              "Cookies de rendimiento: nos ayudan a entender cómo se usa el sitio para mejorarlo.",
              "Cookies de funcionalidad: recuerdan opciones que usted elige (por ejemplo, idioma).",
              "Cookies de terceros: provenientes de servicios externos como mapas o estadísticas.",
            ],
          ],
        },
        {
          t: "Cookies de terceros",
          p: [
            "Algunas funcionalidades del sitio (por ejemplo, los mapas de sucursales) son provistas por terceros como Google, que pueden establecer sus propias cookies, sujetas a sus respectivas políticas de privacidad.",
          ],
        },
        {
          t: "Gestión y desactivación",
          p: [
            "Puede aceptar, bloquear o eliminar las cookies instaladas en su equipo desde la configuración de su navegador (Chrome, Firefox, Safari, Edge, entre otros).",
            "Tenga en cuenta que la desactivación de ciertas cookies puede afectar el funcionamiento del sitio.",
          ],
        },
        {
          t: "Actualizaciones",
          p: [
            "Esta política puede actualizarse para reflejar cambios técnicos, legales o de nuestros servicios. La versión vigente estará siempre disponible en este sitio.",
          ],
        },
        {
          t: "Contacto",
          p: [
            "Para cualquier consulta sobre el uso de cookies, escríbanos a contacto@codimersahn.com.",
          ],
        },
      ]}
    />
  );
}

export default function PoliticaCookies() {
  return (
    <>
      <Helmet>
        <title>Política de Cookies — Financiera CODIMERSA</title>
        <meta name="description" content="Información sobre el uso de cookies en el sitio web de Financiera CODIMERSA." />
        <meta property="og:title" content="Política de Cookies — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/politica-cookies" />
        <link rel="canonical" href="https://codimersahn.com/politica-cookies" />
      </Helmet>
      <PoliticaCookiesInner />
    </>
  );
}
