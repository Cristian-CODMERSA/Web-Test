# CODIMERSA — Sitio Web

Vite + React SPA con funciones serverless de Vercel para el envío de correos
desde los formularios (Contacto y Denuncias) usando el SMTP corporativo.

## Stack

- Vite 7 + React 19
- React Router DOM 6 (SPA)
- React Helmet Async (SEO por página)
- Tailwind CSS v4
- Framer Motion
- Nodemailer (solo en `/api/*`, runtime Node de Vercel)

## Desarrollo local

```bash
bun install            # o: npm install / pnpm install
bun run dev            # Vite en http://localhost:5173
```

> Las funciones `/api/*` **no corren** con `vite dev`. Para probarlas en local
> usa `vercel dev` (`npm i -g vercel` y luego `vercel dev`).

## Variables de entorno (Vercel → Settings → Environment Variables)

| Nombre              | Ejemplo                                                              | Requerido |
| ------------------- | -------------------------------------------------------------------- | --------- |
| `SMTP_HOST`         | `mail.codimersahn.com`                                               | sí        |
| `SMTP_PORT`         | `465`                                                                | sí        |
| `SMTP_USER`         | `contacto@codimersahn.com`                                           | sí        |
| `SMTP_PASS`         | *(contraseña del buzón)*                                             | **sí**    |
| `CONTACT_RECEIVER`  | `contacto@codimersahn.com`                                           | opcional  |
| `DENUNCIAS_RECEIVER`| `contacto@codimersahn.com, cristian.aquino@codimersahn.com`          | opcional  |

Aplica las mismas variables a los tres entornos: **Production / Preview / Development**.

## Despliegue en Vercel

1. Sube este repo a GitHub.
2. En Vercel → **Add New Project** → importa el repo.
3. Framework Preset: **Other** (lee `vercel.json`).
4. Build Command: `vite build` · Output Directory: `dist`.
5. Añade las variables de entorno de arriba.
6. Deploy.
7. En **Settings → Domains** conecta `codimersahn.com` y `www.codimersahn.com`.

## Estructura

```
api/
  contacto.ts          # POST /api/contacto  → Nodemailer SMTP
  denuncia.ts          # POST /api/denuncia  → Nodemailer SMTP (multi-destinatario)
src/
  App.tsx              # Rutas SPA
  main.tsx             # Bootstrap (HelmetProvider + BrowserRouter)
  pages/               # Una página por ruta
  components/          # Header, Footer, SiteLayout, RouteHead, etc.
  styles.css           # Tokens + Tailwind v4
public/
  sitemap.xml
  robots.txt
  favicon.png
  docs/                # PDFs (estados financieros)
  news/                # Imágenes de noticias
vercel.json            # Rewrites SPA + build config
```

## Añadir contenido sin panel admin

- **PDFs (estados financieros)**: coloca el archivo en `public/docs/` y marca
  `available: true` en `src/pages/estados-financieros.tsx`.
- **Noticias**: edita el array de `src/pages/noticias.tsx`; las imágenes
  van en `public/news/`.

## SEO

- Cada página define `<RouteHead>` con title/description/canonical/og.
- `index.html` contiene el JSON-LD de `FinancialService` y los meta globales.
- `public/sitemap.xml` y `public/robots.txt` ya apuntan a `https://codimersahn.com`.
