import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

import { contactFormSchema, type ContactFormData } from "@/lib/validations/contact"

// ---------------------------------------------------------------------------
// Rate limit simples em memória: no máximo RATE_LIMIT envios por IP a cada RATE_WINDOW_MS.
// Observação: em ambiente serverless (ex.: Vercel) a memória não é compartilhada entre
// instâncias, então isso é uma proteção básica. Para algo robusto use Upstash/Redis.
// ---------------------------------------------------------------------------
const RATE_LIMIT = 3
const RATE_WINDOW_MS = 10 * 60 * 1000
const requestsByIp = new Map<string, number[]>()

function isRateLimited(ip: string) {
  const now = Date.now()
  const recent = (requestsByIp.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS)

  if (recent.length >= RATE_LIMIT) {
    requestsByIp.set(ip, recent)
    return true
  }

  recent.push(now)
  requestsByIp.set(ip, recent)
  return false
}

function getClientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || req.headers.get("x-real-ip")
    || "unknown"
}

// Escapa caracteres especiais para que o texto do visitante nunca vire HTML no e-mail.
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

const FIELD_LABELS: Record<"email" | "subject" | "message", string> = {
  email: "E-mail",
  subject: "Assunto",
  message: "Mensagem",
}

function buildEmail({ email, subject, message }: ContactFormData) {
  const fields = { email, subject, message }

  const text = Object.entries(fields)
    .map(([key, value]) => `${FIELD_LABELS[key as keyof typeof fields]}: ${value}`)
    .join("\n")

  const htmlFields = Object.entries(fields)
    .map(([key, value]) => `
      <h3 style="margin:0 0 6px;font-size:15px;color:#2a2a2a;">${FIELD_LABELS[key as keyof typeof fields]}</h3>
      <p style="margin:0 0 20px;font-size:15px;line-height:22px;color:#2a2a2a;white-space:pre-wrap;">${escapeHtml(value)}</p>`)
    .join("")

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
  <head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /></head>
  <body style="margin:0;padding:24px;background:#f4f4f5;font-family:Helvetica,Arial,sans-serif;">
    <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:12px;padding:24px;border-top:4px solid #ea580c;">
      <h2 style="margin:0 0 20px;color:#18181b;">Nova mensagem do portfólio</h2>
      ${htmlFields}
    </div>
  </body>
</html>`

  return { text, html }
}

const GMAIL_USER = process.env.GMAIL_USER
const GMAIL_PASS = process.env.GMAIL_PASS

export async function POST(req: Request) {
  if (!GMAIL_USER || !GMAIL_PASS) {
    console.error("[contact] GMAIL_USER/GMAIL_PASS não configurados")
    return NextResponse.json({ message: "Serviço de e-mail indisponível" }, { status: 500 })
  }

  if (isRateLimited(getClientIp(req))) {
    return NextResponse.json(
      { message: "Muitas mensagens em pouco tempo. Tente novamente mais tarde." },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ message: "Requisição inválida" }, { status: 400 })
  }

  // Validação no servidor com o mesmo schema do formulário (nunca confie só no front-end).
  const parsed = contactFormSchema.safeParse((body as { data?: unknown })?.data)
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Dados inválidos", errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  // Honeypot preenchido = bot. Responde como sucesso para não dar pistas, mas não envia nada.
  if (parsed.data.website) {
    return NextResponse.json({ message: "Success" }, { status: 201 })
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_PASS },
  })

  // Remove quebras de linha do assunto para evitar injeção de cabeçalhos no e-mail.
  const safeSubject = parsed.data.subject.replace(/[\r\n]+/g, " ")

  try {
    await transporter.sendMail({
      from: GMAIL_USER,
      to: GMAIL_USER,
      replyTo: parsed.data.email,
      subject: `Nova Mensagem de Contato: ${safeSubject}`,
      ...buildEmail(parsed.data),
    })
    return NextResponse.json({ message: "Success" }, { status: 201 })
  } catch (error) {
    // O erro detalhado fica só no log do servidor; o cliente recebe uma mensagem genérica.
    console.error("[contact] Falha ao enviar e-mail:", error)
    return NextResponse.json({ message: "Não foi possível enviar a mensagem" }, { status: 500 })
  }
}
