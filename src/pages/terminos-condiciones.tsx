import { Helmet } from "react-helmet-async";
import { LegalPage } from "@/components/LegalPage";

function TerminosCondicionesInner() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Términos y Condiciones"
      intro="El uso del sitio web de Financiera CODIMERSA implica la aceptación de los siguientes términos y condiciones. Si no está de acuerdo, le solicitamos abstenerse de utilizar el sitio."
      updated="Mayo 2026"
      sections={[
        {
          t: "Información general",
          p: [
            "Este sitio es operado por Financiera CODIMERSA, S.A., institución financiera hondureña supervisada por la Comisión Nacional de Bancos y Seguros (CNBS).",
            "La información contenida tiene fines informativos y no constituye, por sí sola, una oferta vinculante de productos o servicios financieros.",
          ],
        },
        {
          t: "Uso aceptable",
          p: [
            "El usuario se compromete a utilizar el sitio de forma lícita, sin afectar su funcionamiento ni vulnerar derechos de terceros.",
            "Queda prohibido intentar acceder a áreas restringidas, alterar contenidos o realizar ingeniería inversa sobre los sistemas del sitio.",
          ],
        },
        {
          t: "Productos y servicios",
          p: [
            "El otorgamiento de cualquier producto o servicio financiero está sujeto a evaluación, políticas internas, disponibilidad y a la suscripción de los contratos correspondientes.",
            "Las tasas, plazos y condiciones publicadas pueden variar y siempre prevalecerán las pactadas en el contrato firmado con el cliente.",
          ],
        },
        {
          t: "Propiedad intelectual",
          p: [
            "Todos los contenidos del sitio (textos, gráficos, logos, código) son propiedad de Financiera CODIMERSA o de sus licenciantes, y están protegidos por la legislación aplicable.",
            "Se prohíbe su reproducción total o parcial sin autorización previa y por escrito.",
          ],
        },
        {
          t: "Enlaces a terceros",
          p: [
            "El sitio puede contener enlaces a páginas de terceros. CODIMERSA no es responsable del contenido, políticas o prácticas de esos sitios.",
          ],
        },
        {
          t: "Limitación de responsabilidad",
          p: [
            "CODIMERSA no será responsable por daños derivados del uso o imposibilidad de uso del sitio, interrupciones, errores o presencia de virus, salvo en los casos previstos por la ley.",
          ],
        },
        {
          t: "Modificaciones y legislación aplicable",
          p: [
            "CODIMERSA podrá modificar estos términos en cualquier momento. La versión vigente será la publicada en este sitio.",
            "Estos términos se rigen por las leyes de la República de Honduras. Cualquier controversia se resolverá ante los tribunales competentes del país.",
          ],
        },
      ]}
    />
  );
}

export default function TerminosCondiciones() {
  return (
    <>
      <Helmet>
        <title>Términos y Condiciones — Financiera CODIMERSA</title>
        <meta name="description" content="Términos y condiciones de uso del sitio web de Financiera CODIMERSA." />
        <meta property="og:title" content="Términos y Condiciones — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/terminos-condiciones" />
        <link rel="canonical" href="https://codimersahn.com/terminos-condiciones" />
      </Helmet>
      <TerminosCondicionesInner />
    </>
  );
}
