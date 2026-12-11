import { type NextRequest, NextResponse } from "next/server"

/**
 * Contact form handler.
 * 1. Emails the message to CTL: through Resend when RESEND_API_KEY is set, otherwise through FormSubmit.
 * 2. Still forwards it to the existing automation webhook.
 * The visitor sees success if at least one of the two worked.
 */

const CONTACT_TO = process.env.CONTACT_TO_EMAIL || "benthamihamza3@gmail.com"
// Until ctlsolution.org is verified in Resend, only its test sender can be used.
const CONTACT_FROM = process.env.CONTACT_FROM_EMAIL || "Site CTL <onboarding@resend.dev>"
const WEBHOOK_URL = "https://primary-production-663b.up.railway.app/webhook/2d88147e-e27d-4913-a4ed-38ac1999ed6d"

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string)

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "")

async function sendEmail(data: { name: string; email: string; company: string; message: string }) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) throw new Error("RESEND_API_KEY is not set")

  const rows = [
    ["Nom", data.name],
    ["E-mail", data.email],
    ["Entreprise", data.company || "—"],
  ]
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#1a1a1a">
      <h2 style="margin:0 0 16px">Nouveau message depuis ctlsolution.org</h2>
      <table style="border-collapse:collapse;margin-bottom:16px">
        ${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#7b7b7b">${k}</td><td style="padding:4px 0"><strong>${escape(v)}</strong></td></tr>`).join("")}
      </table>
      <div style="padding:16px;background:#f6f5f2;border-left:4px solid #F4D21F;white-space:pre-wrap">${escape(data.message)}</div>
      <p style="color:#7b7b7b;font-size:13px">Répondez directement à cet e-mail pour écrire à ${escape(data.name)}.</p>
    </div>`

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      reply_to: data.email,
      subject: `Contact site CTL : ${data.name}${data.company ? ` (${data.company})` : ""}`,
      html,
      text: `Nom : ${data.name}\nE-mail : ${data.email}\nEntreprise : ${data.company || "—"}\n\n${data.message}`,
    }),
  })
  if (!response.ok) throw new Error(`Resend responded with ${response.status}: ${await response.text()}`)
}

/**
 * Fallback when RESEND_API_KEY is not set: FormSubmit relays the message to CONTACT_TO
 * with no account or key. The very first message triggers a one-time "Activate Form"
 * email to that address; once the link is clicked, every message is delivered.
 */
async function sendViaFormSubmit(data: { name: string; email: string; company: string; message: string }) {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://ctlsolution.org"
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_TO)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Origin: site, Referer: `${site}/contact` },
    body: JSON.stringify({
      _subject: `Contact site CTL : ${data.name}${data.company ? ` (${data.company})` : ""}`,
      _replyto: data.email,
      _template: "table",
      _captcha: "false",
      Nom: data.name,
      email: data.email,
      Entreprise: data.company || "—",
      Message: data.message,
    }),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || String(result.success) !== "true") {
    throw new Error(`FormSubmit responded with ${response.status}: ${JSON.stringify(result)}`)
  }
}

async function forwardToWebhook(data: { name: string; email: string; company: string; message: string }) {
  const response = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, timestamp: new Date().toISOString(), source: "CTL Website Contact Form" }),
  })
  if (!response.ok) throw new Error(`Webhook responded with status: ${response.status}`)
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 })
  }

  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 160),
    message: clean(body.message, 5000),
  }
  if (!data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ success: false, message: "Please fill in your name, a valid email and a message." }, { status: 400 })
  }

  const [email, webhook] = await Promise.allSettled([
    process.env.RESEND_API_KEY ? sendEmail(data) : sendViaFormSubmit(data),
    forwardToWebhook(data),
  ])
  if (email.status === "rejected") console.error("Contact form email error:", email.reason)
  if (webhook.status === "rejected") console.error("Contact form webhook error:", webhook.reason)

  if (email.status === "fulfilled" || webhook.status === "fulfilled") {
    return NextResponse.json({ success: true, message: "Message sent successfully!" })
  }
  return NextResponse.json(
    { success: false, message: "Failed to send message. Please try again or contact us directly." },
    { status: 500 },
  )
}
