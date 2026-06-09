import { Helmet } from "react-helmet-async";
import { LegalPage } from "@/components/LegalPage";

function AvisoPrivacidadInner() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Aviso de Privacidad"
      intro="En Financiera CODIMERSA protegemos la información personal y financiera de nuestros clientes y visitantes, conforme a la legislación hondureña y a la normativa emitida por la Comisión Nacional de Bancos y Seguros (CNBS)."
      updated="Mayo 2026"
      sections={[
        {
          t: "Responsable del tratamiento",
          p: [
            "Financiera CODIMERSA, S.A., con domicilio en Barrio Mercedes, 4a Avenida, Edificio CODIMERSA, 2da Planta, Santa Rosa de Copán, Honduras, es la responsable del tratamiento de los datos personales que usted nos proporcione.",
            "Para cualquier consulta puede escribirnos a contacto@codimersahn.com.",
          ],
        },
        {
          t: "Datos personales que recopilamos",
          p: [
            "Podemos recopilar las siguientes categorías de datos:",
            [
              "Datos de identificación: nombre, apellidos, número de identidad, fecha de nacimiento.",
              "Datos de contacto: dirección, teléfono, correo electrónico.",
              "Datos financieros: ingresos, referencias crediticias, historial de pagos.",
              "Datos de navegación: dirección IP, dispositivo y páginas visitadas en nuestro sitio.",
            ],
          ],
        },
        {
          t: "Finalidades del tratamiento",
          p: [
            "Los datos personales se utilizan para:",
            [
              "Evaluar y otorgar productos y servicios financieros solicitados.",
              "Cumplir obligaciones contractuales, legales y regulatorias.",
              "Realizar análisis de riesgo crediticio y prevención de fraude y lavado de activos.",
              "Brindar atención al cliente y enviar comunicaciones relacionadas con su relación con nosotros.",
            ],
          ],
        },
        {
          t: "Conservación y seguridad",
          p: [
            "Conservamos los datos personales únicamente durante el tiempo necesario para cumplir las finalidades mencionadas y las obligaciones legales aplicables.",
            "Aplicamos medidas técnicas, administrativas y físicas razonables para proteger la información contra accesos no autorizados, alteración, pérdida o divulgación.",
          ],
        },
        {
          t: "Transferencias a terceros",
          p: [
            "Sus datos podrán compartirse con autoridades regulatorias, centrales de riesgo crediticio autorizadas y proveedores tecnológicos contratados por CODIMERSA, siempre bajo estricta confidencialidad y conforme a la ley aplicable.",
          ],
        },
        {
          t: "Derechos del titular",
          p: [
            "Usted tiene derecho a acceder, rectificar, actualizar y, cuando proceda, solicitar la eliminación de sus datos personales, así como a oponerse a determinados tratamientos.",
            "Para ejercer estos derechos puede escribirnos a contacto@codimersahn.com o acudir a cualquiera de nuestras sucursales.",
          ],
        },
        {
          t: "Cambios al aviso",
          p: [
            "Este aviso podrá actualizarse en cualquier momento para reflejar cambios normativos o de nuestros procesos. La versión vigente estará siempre disponible en este sitio web.",
          ],
        },
      ]}
    />
  );
}

export default function AvisoPrivacidad() {
  return (
    <>
      <Helmet>
        <title>Aviso de Privacidad — Financiera CODIMERSA</title>
        <meta name="description" content="Aviso de privacidad y tratamiento de datos personales de Financiera CODIMERSA." />
        <meta property="og:title" content="Aviso de Privacidad — Financiera CODIMERSA" />
        <meta property="og:url" content="https://codimersahn.com/aviso-privacidad" />
        <link rel="canonical" href="https://codimersahn.com/aviso-privacidad" />
      </Helmet>
      <AvisoPrivacidadInner />
    </>
  );
}
