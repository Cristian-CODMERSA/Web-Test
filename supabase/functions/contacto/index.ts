import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function emailTemplate(title: string, rows: Array<[string, string]>, message: string) {
  const safeRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;background:#f8fafc;color:#475569;font-size:13px;font-weight:600;width:160px;border-bottom:1px solid #e2e8f0;">${escapeHtml(k)}</td><td style="padding:8px 12px;color:#0f172a;font-size:14px;border-bottom:1px solid #e2e8f0;">${escapeHtml(v) || "—"}</td></tr>`,
    )
    .join("");
  const safeMsg = escapeHtml(message).replace(/\n/g, "<br/>");
  const fecha = new Date().toLocaleString("es-HN", { timeZone: "America/Tegucigalpa" });
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 0;"><tr><td align="center">
  <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,.05);">
    <tr><td style="background:linear-gradient(135deg,#dc2626,#1e3a8a);padding:24px 28px;color:#fff;">
      <div style="font-size:11px;letter-spacing:.18em;text-transform:uppercase;opacity:.85;">Financiera CODIMERSA</div>
      <div style="font-size:22px;font-weight:700;margin-top:6px;">${escapeHtml(title)}</div>
    </td></tr>
    <tr><td style="padding:24px 28px;">
      <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">${safeRows}</table>
      <div style="margin-top:20px;"><div style="font-size:12px;color:#64748b;font-weight:600;text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px;">Mensaje</div>
      <div style="background:#f8fafc;border-left:3px solid #dc2626;padding:14px 16px;border-radius:6px;color:#0f172a;font-size:14px;line-height:1.6;">${safeMsg}</div></div>
      <div style="margin-top:24px;padding-top:16px;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8;">Recibido: ${fecha} (CST)</div>
    </td></tr>
    <tr><td style="background:#0f172a;padding:14px 28px;color:#94a3b8;font-size:11px;text-align:center;">Notificación automática · codimersahn.com</td></tr>
  </table></td></tr></table></body></html>`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
  try {
    const body = await req.json();
    const nombre = String(body.nombre || "").trim();
    const apellido = String(body.apellido || "").trim();
    const email = String(body.email || "").trim();
    const telefono = String(body.telefono || "").trim();
    const asunto = String(body.asunto || "").trim();
    const mensaje = String(body.mensaje || "").trim();
    const website = String(body.website || "");

    if (website) return new Response(JSON.stringify({ ok: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (nombre.length < 2 || !email.includes("@") || asunto.length < 2 || mensaje.length < 5) {
      return new Response(JSON.stringify({ error: "Datos inválidos" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const host = Deno.env.get("SMTP_HOST") || "mail.codimersahn.com";
    const port = Number(Deno.env.get("SMTP_PORT") || 465);
    const user = Deno.env.get("SMTP_USER") || "contacto@codimersahn.com";
    const pass = Deno.env.get("SMTP_PASS");
    if (!pass) {
      console.error("SMTP_PASS no configurado");
      return new Response(JSON.stringify({ error: "Configuración SMTP incompleta" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const client = new SMTPClient({
      connection: { hostname: host, port, tls: port === 465, auth: { username: user, password: pass } },
    });

    const nombreCompleto = `${nombre}${apellido ? " " + apellido : ""}`;
    const html = emailTemplate(
      "Nuevo mensaje desde la página web",
      [["Nombre", nombreCompleto], ["Correo", email], ["Teléfono", telefono], ["Asunto", asunto]],
      mensaje,
    );

    await client.send({
      from: `Financiera CODIMERSA Web <${user}>`,
      to: Deno.env.get("CONTACT_RECEIVER") || "contacto@codimersahn.com",
      replyTo: email,
      subject: `Nuevo mensaje desde la página web — ${asunto}`,
      html,
      content: "Nuevo mensaje desde la página web",
    });
    await client.close();

    return new Response(JSON.stringify({ ok: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Error enviando el mensaje" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
