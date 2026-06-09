## Migración a Vercel (Vite SPA + funciones serverless)

Esta migración **reemplaza TanStack Start por Vite + React Router** y **rompe la preview de Lovable**. Después de aplicarla, deberás continuar el proyecto fuera de Lovable (GitHub + Vercel).

### Qué hago

**1. Reemplazo del stack**
- Elimino `@tanstack/react-start`, `@tanstack/react-router`, `@cloudflare/*`, `nodemailer` del bundle del cliente, `@lovable.dev/vite-tanstack-config`.
- Añado `react-router-dom`, `react-helmet-async`.
- Reescribo `vite.config.ts` a Vite estándar (plugin React + Tailwind + alias `@`).
- Borro `src/server.ts`, `src/start.ts`, `src/router.tsx`, `src/routeTree.gen.ts`, `wrangler.jsonc`, `src/lib/error-capture.ts`, `src/lib/error-page.ts`.

**2. Routing (17 rutas)**
- Creo `src/App.tsx` con `<BrowserRouter>` + `<Routes>` para las 16 páginas.
- Convierto cada `src/routes/*.tsx` a un componente normal en `src/pages/`. La lógica de UI no cambia — solo quito `createFileRoute(...)({ component })` y muevo el `head()` a `<Helmet>`.
- `sitemap.xml` pasa a `public/sitemap.xml` (estático) — ya tenemos las URLs fijas.

**3. Formularios → funciones serverless Vercel**
- Creo `api/contacto.ts` y `api/denuncia.ts` (Node runtime de Vercel) con Nodemailer + el mismo SMTP corporativo.
- Los formularios en `Contacto.tsx` y `Denuncias.tsx` cambian de `useServerFn(...)` a `fetch('/api/contacto', { method: 'POST', body: JSON.stringify(...) })`.
- Borro `src/lib/contacto.functions.ts` y `src/lib/email.server.ts`. La lógica de email vive ahora dentro de `api/`.

**4. SEO**
- `<HelmetProvider>` en `main.tsx`.
- Cada página define `<Helmet>` con title/description/og/canonical.
- JSON-LD del root pasa al layout principal.
- `public/robots.txt` ya está bien.

**5. Vercel**
- `vercel.json` con rewrites SPA (`/((?!api/).*) → /index.html`).
- README con: variables de entorno (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER`, `DENUNCIAS_RECEIVER`), pasos GitHub → Vercel → dominio.

### Lo que NO cambia
- `src/components/*` (Header, Footer, CookieBanner, WhatsAppFab, LegalPage, SiteLayout, ui/*) — solo cambio los `<Link to="/x">` de TanStack por los de React Router.
- `src/styles.css`, tokens, tailwind.
- `public/docs/*`, `public/news/*`, `public/favicon.png`.
- Textos, contenido, marca CODIMERSA.

### Después de aplicar
1. Descargas el código (GitHub export desde Lovable).
2. `bun install` localmente.
3. Conectas el repo a Vercel.
4. En Vercel → Settings → Environment Variables añades `SMTP_PASS` y las otras.
5. Deploy → conectas `codimersahn.com`.

### Riesgo asumido
- La preview de Lovable mostrará error o pantalla en blanco después de esta migración. Es esperado.
- Los formularios **no se podrán probar dentro de Lovable** (las funciones `/api/*` solo corren en Vercel). Solo funcionarán tras el deploy.
