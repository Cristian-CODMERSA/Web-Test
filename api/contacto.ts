import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";
import { z } from "zod";

const schema = z.object({
  nombre: z.string().trim().min(2).max(80),
  apellido: z.string().trim().max(80).optional().default(""),
  email: z.string().trim().email().max(255),
  telefono: z.string().trim().max(30).optional().default(""),
  asunto: z.string().trim().min(2).max(120),
  mensaje: z.string().trim().min(5).max(2000),
  website: z.string().max(0).optional().default(""),
});

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function emailTemplate(title: string, rows: Array<[string, string]>, message: string) {
  const safeRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;background:#f8fafc;color:#475569;font-size:13px;font-weight:600;width:160px;border-bottom:1px solid #e2e8f0;">${escapeHtml(
          k,
        )}</td><td style="padding:8px 12px;color:#0f172a;font-size:14px;border-bottom:1px solid #e2e8f0;">${escapeHtml(v) || "—"}</td></tr>`,
    )
    .join("");
  const safeMsg = escapeHtml(message).replace(/\n/g, "<br/>");
  const fecha = new Date().toLocaleString("es-HN", { timeZone: "America/Tegucigalpa" });
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 0;">
    <tr><td align="center">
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
      </table>
    </td></tr>
  </table></body></html>`;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const parsed = schema.parse(req.body);
    if (parsed.website) return res.status(200).json({ ok: true }); // honeypot

    const host = process.env.SMTP_HOST || "mail.codimersahn.com";
    const port = Number(process.env.SMTP_PORT || 465);
    const user = process.env.SMTP_USER || "contacto@codimersahn.com";
    const pass = process.env.SMTP_PASS;
    if (!pass) {
      console.error("SMTP_PASS no configurado");
      return res.status(500).json({ error: "Configuración SMTP incompleta" });
    }
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const nombreCompleto = `${parsed.nombre}${parsed.apellido ? " " + parsed.apellido : ""}`;
    const html = emailTemplate(
      "Nuevo mensaje desde la página web",
      [
        ["Nombre", nombreCompleto],
        ["Correo", parsed.email],
        ["Teléfono", parsed.telefono || ""],
        ["Asunto", parsed.asunto],
      ],
      parsed.mensaje,
    );

    await transporter.sendMail({
      from: `"Financiera CODIMERSA Web" <${user}>`,
      to: process.env.CONTACT_RECEIVER || "contacto@codimersahn.com",
      replyTo: parsed.email,
      subject: `Nuevo mensaje desde la página web — ${parsed.asunto}`,
      html,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: "Datos inválidos", issues: err.issues });
    }
    console.error(err);
    return res.status(500).json({ error: "Error enviando el mensaje" });
  }
}
