import "server-only"

import { createHmac, randomBytes } from "node:crypto"

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"

function base32Encode(buf: Buffer): string {
  let bits = 0
  let value = 0
  let output = ""
  for (const byte of buf) {
    value = (value << 8) | byte
    bits += 8
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31]
      bits -= 5
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31]
  }
  return output
}

function base32Decode(input: string): Buffer {
  const clean = input.toUpperCase().replace(/=+$/, "")
  let bits = 0
  let value = 0
  const bytes: number[] = []
  for (const char of clean) {
    const idx = BASE32_ALPHABET.indexOf(char)
    if (idx === -1) continue
    value = (value << 5) | idx
    bits += 5
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xff)
      bits -= 8
    }
  }
  return Buffer.from(bytes)
}

export function generateTotpSecret(): string {
  return base32Encode(randomBytes(20))
}

export function totpNow(secret: string, step = 30, digits = 6): string {
  const counter = Math.floor(Date.now() / 1000 / step)
  const buf = Buffer.alloc(8)
  buf.writeBigUInt64BE(BigInt(counter))
  const hmac = createHmac("sha1", base32Decode(secret)).update(buf).digest()
  const offset = hmac[hmac.length - 1] & 0x0f
  const code =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff)
  return (code % 10 ** digits).toString().padStart(digits, "0")
}

export function verifyTotp(secret: string, token: string, window = 1): boolean {
  for (let errorWindow = -window; errorWindow <= window; errorWindow++) {
    const counter = Math.floor(Date.now() / 1000 / 30) + errorWindow
    const buf = Buffer.alloc(8)
    buf.writeBigUInt64BE(BigInt(counter))
    const hmac = createHmac("sha1", base32Decode(secret)).update(buf).digest()
    const offset = hmac[hmac.length - 1] & 0x0f
    const code =
      ((hmac[offset] & 0x7f) << 24) |
      ((hmac[offset + 1] & 0xff) << 16) |
      ((hmac[offset + 2] & 0xff) << 8) |
      (hmac[offset + 3] & 0xff)
    const candidate = (code % 1_000_000).toString().padStart(6, "0")
    if (candidate === token) return true
  }
  return false
}

export function otpauthUrl(secret: string, account: string): string {
  const label = encodeURIComponent(`Kinora:${account}`)
  const uri = encodeURIComponent(`otpauth://totp/${label}?secret=${secret}&issuer=Kinora`)
  return `otpauth://totp/${label}?secret=${secret}&issuer=Kinora&image=${encodeURIComponent("https://kinora.com/icon.png")}&${uri.split("?")[1]}`
}