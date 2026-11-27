// Contact form endpoint. Validates the lead, screens out bots and emails it to Rex over SMTP.
// Needs SMTP_HOST, SMTP_USER and SMTP_PASS on the server. The rest are optional (see .env.example).
import nodemailer from "nodemailer";
import { CONTACT } from "@/data/site";

export const runtime = "nodejs";

let transport;
function getTransport() {
  if (transport) return transport;
  const port = Number(process.env.SMTP_PORT) || 587;
  transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    // 465 uses TLS from the start. 587 and 25 upgrade with STARTTLS, which is required here.
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    requireTLS: port !== 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  return transport;
}

const LIMITS = { name: 100, email: 200, company: 150, phone: 40, topic: 120, message: 5000 };
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const MIN_FILL_MS = 3000;

// Best effort per-instance limit: 5 submissions per IP every 10 minutes.
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneLine = (v) => v.replace(/[\r\n]+/g, " ");
const esc = (v) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fail = (status, error) => Response.json({ ok: false, error }, { status });

export async function POST(request) {
  if (!(request.headers.get("content-type") || "").includes("application/json")) return fail(415, "Unsupported request.");

  let body;
  try { body = await request.json(); } catch { return fail(400, "Unsupported request."); }

  // Bots fill the hidden field or submit instantly. Answer as if it worked so they don't retry.
  const startedAt = Number(body.startedAt) || 0;
  if (clean(body.website, 200) || Date.now() - startedAt < MIN_FILL_MS) return Response.json({ ok: true });

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return fail(429, "Too many messages. Please call or email Rex directly.");

  const lead = Object.fromEntries(Object.entries(LIMITS).map(([k, max]) => [k, clean(body[k], max)]));
  for (const k of ["name", "email", "company", "phone", "topic"]) lead[k] = oneLine(lead[k]);
  if (!lead.name) return fail(422, "Please add your name.");
  if (!EMAIL_RE.test(lead.email)) return fail(422, "Please add a valid email address.");
  if (lead.message.length < 10) return fail(422, "Please tell Rex a little more about what's going on.");

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error("contact: SMTP_HOST, SMTP_USER or SMTP_PASS is not set");
    return fail(503, "The form isn't available right now.");
  }

  const rows = [["Name", lead.name], ["Email", lead.email], ["Phone", lead.phone], ["Company", lead.company], ["Challenge", lead.topic]].filter(([, v]) => v);
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", lead.message, "", "Sent from the contact form on getclientaccess.com. Reply to this email to answer them directly."].join("\n");
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#555;vertical-align:top"><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`
    + `<p style="font-family:Arial,sans-serif;font-size:15px;white-space:pre-wrap;border-left:3px solid #c2410c;padding-left:12px">${esc(lead.message)}</p>`
    + `<p style="font-family:Arial,sans-serif;font-size:13px;color:#777">Sent from the contact form on getclientaccess.com. Reply to this email to answer them directly.</p>`;

  try {
    await getTransport().sendMail({
      // Most SMTP servers only accept mail from the account that logged in.
      from: process.env.CONTACT_FROM || { name: "Get Client Access Website", address: process.env.SMTP_USER },
      to: (process.env.CONTACT_TO || CONTACT.email).split(",").map((s) => s.trim()).filter(Boolean),
      replyTo: { name: lead.name, address: lead.email },
      subject: `New lead: ${lead.name}${lead.company ? `, ${lead.company}` : ""}`,
      text,
      html,
    });
  } catch (err) {
    console.error("contact: send failed", err);
    return fail(502, "Your message didn't go through.");
  }

  return Response.json({ ok: true });
}
