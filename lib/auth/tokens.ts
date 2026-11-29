import "server-only"

import { createHash, randomBytes } from "node:crypto"

import { prisma } from "@/db/prisma"

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex")
}

export async function createVerificationToken(
  identifier: string,
  ttlMs = 30 * 60 * 1000,
): Promise<string> {
  const token = randomBytes(32).toString("hex")
  await prisma.verificationToken.deleteMany({ where: { identifier } })
  await prisma.verificationToken.create({
    data: {
      identifier,
      token: hashToken(token),
      expires: new Date(Date.now() + ttlMs),
    },
  })
  return token
}

export async function consumeVerificationToken(
  identifier: string,
  token: string,
): Promise<boolean> {
  const record = await prisma.verificationToken.findFirst({
    where: { identifier, token: hashToken(token) },
  })
  if (!record || record.expires < new Date()) {
    await prisma.verificationToken.deleteMany({ where: { identifier } })
    return false
  }
  await prisma.verificationToken.deleteMany({ where: { identifier } })
  return true
}

export async function sendEmail(
  to: string,
  subject: string,
  text: string,
): Promise<void> {
  const key = process.env.RESEND_API_KEY
  const from = process.env.SENDER_EMAIL ?? "no-reply@kinora.com"
  if (!key) {
    console.info(`[email:stub] to ${to} — ${subject}\n${text}`)
    return
  }
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, text }),
  }).catch(() => undefined)
}