import "server-only"

import { randomInt } from "node:crypto"

type OtpRecord = { code: string; expiresAt: number; attempts: number }

const globalStore = globalThis as typeof globalThis & {
  __otp?: Map<string, OtpRecord>
}
const store = globalStore.__otp ?? new Map<string, OtpRecord>()
globalStore.__otp = store

function normalize(phone: string) {
  return phone.replace(/[\s-]/g, "")
}

export async function createOtp(
  phone: string,
  ttlMs = 5 * 60 * 1000,
): Promise<string> {
  const code = String(randomInt(100000, 1000000))
  store.set(normalize(phone), {
    code,
    expiresAt: Date.now() + ttlMs,
    attempts: 0,
  })
  await sendSms(phone, `Your Kinora verification code is ${code}`)
  return code
}

export async function verifyOtp(phone: string, code: string): Promise<boolean> {
  const record = store.get(normalize(phone))
  if (!record || record.expiresAt < Date.now()) return false
  if (record.attempts >= 5) return false
  record.attempts += 1
  if (record.code !== code) return false
  store.delete(normalize(phone))
  return true
}

export async function sendSms(phone: string, message: string): Promise<void> {
  const url = process.env.SMS_PROVIDER_URL
  const key = process.env.SMS_PROVIDER_KEY
  if (!url || !key) {
    console.info(`[sms:stub] to ${phone}: ${message}`)
    return
  }
  await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ to: phone, message }),
  }).catch(() => undefined)
}

export async function sendWhatsApp(
  phone: string,
  message: string,
): Promise<void> {
  const token = process.env.WHATSAPP_TOKEN
  const phoneId = process.env.WHATSAPP_PHONE_ID
  if (!token || !phoneId) {
    console.info(`[whatsapp:stub] to ${phone}: ${message}`)
    return
  }
  await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: phone,
      type: "text",
      text: { body: message },
    }),
  }).catch(() => undefined)
}