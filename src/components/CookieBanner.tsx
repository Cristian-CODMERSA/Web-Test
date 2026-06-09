import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "codimersa.cookies.accepted.v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, new Date().toISOString());
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-md"
    >
      <div className="rounded-2xl border border-border bg-card/95 backdrop-blur shadow-elegant p-5">
        <div className="flex items-start gap-3">
          <div className="size-10 shrink-0 rounded-full bg-primary/10 grid place-items-center">
            <Cookie className="size-5 text-primary" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-semibold text-foreground">
              Usamos cookies
            </h2>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
              Utilizamos cookies necesarias para el correcto funcionamiento del sitio y, con tu consentimiento, cookies para mejorar tu experiencia. Consulta nuestra{" "}
              <Link to="/politica-cookies" className="font-semibold text-primary underline-offset-2 hover:underline">
                Política de Cookies
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={accept}
                className="btn-cta inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold"
              >
                Aceptar
              </button>
              <Link
                to="/politica-cookies"
                className="inline-flex items-center justify-center rounded-full border border-input bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent"
              >
                Más información
              </Link>
            </div>
          </div>
          <button
            type="button"
            onClick={accept}
            aria-label="Cerrar aviso de cookies"
            className="size-7 grid place-items-center rounded-full text-muted-foreground hover:bg-secondary"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
