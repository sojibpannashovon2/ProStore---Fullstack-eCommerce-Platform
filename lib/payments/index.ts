import "server-only"

import { z } from "zod"

import { prisma } from "@/db/prisma"

const checkoutSchema = z.object({
  orderId: z.string().uuid(),
  amount: z.number().nonnegative(),
  currency: z.enum(["USD", "BDT"]).default("BDT"),
  customerName: z.string().min(1),
  customerPhone: z.string().min(6),
  customerEmail: z.string().email().optional(),
})

export interface PaymentAdapter {
  id: string
  isConfigured(): boolean
  createCheckout(input: z.infer<typeof checkoutSchema>): Promise<{
    redirectUrl: string
    referenceId: string
  } | null>
}

class BkashAdapter implements PaymentAdapter {
  id = "bkash"
  isConfigured() {
    return Boolean(process.env.BKASH_APP_KEY && process.env.BKASH_APP_SECRET)
  }
  async createCheckout(input: z.infer<typeof checkoutSchema>) {
    if (!this.isConfigured()) return null
    // Tokenized checkout: create grant token then create payment.
    const base = process.env.BKASH_BASE_URL ?? "https://tokenized.pay.bkash.com"
    const auth = Buffer.from(
      `${process.env.BKASH_APP_KEY}:${process.env.BKASH_APP_SECRET}`,
    ).toString("base64")
    const tokenRes = await fetch(`${base}/checkout/tokenised/v1.2.0-beta/token/grant`, {
      method: "POST",
      headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
      body: JSON.stringify({ app_key: process.env.BKASH_APP_KEY, app_secret: process.env.BKASH_APP_SECRET }),
    })
    const tokenJson = (await tokenRes.json()) as { id_token?: string }
    if (!tokenJson.id_token) return null
    const createRes = await fetch(`${base}/checkout/tokenised/v1.2.0-beta/payment/create`, {
      method: "POST",
      headers: { Authorization: tokenJson.id_token, "X-App-Key": process.env.BKASH_APP_KEY! },
      body: JSON.stringify({
        mode: "0011",
        purpose: "01",
        amount: String(input.amount),
        currency: input.currency,
        merchantInvoiceNumber: input.orderId,
        callbackURL: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/payments/bkash/callback`,
      }),
    })
    const createJson = (await createRes.json()) as { paymentID?: string; redirectURL?: string }
    if (!createJson.paymentID || !createJson.redirectURL) return null
    await prisma.payment
      .create({
        data: {
          orderId: input.orderId,
          provider: "bkash",
          providerReference: createJson.paymentID,
          status: "pending",
          amount: input.amount,
          currency: input.currency,
        },
      })
      .catch(() => undefined)
    return { redirectUrl: createJson.redirectURL, referenceId: createJson.paymentID }
  }
}

class NagadAdapter implements PaymentAdapter {
  id = "nagad"
  isConfigured() {
    return Boolean(process.env.NAGAD_MERCHANT_ID && process.env.NAGAD_PRIVATE_KEY)
  }
  async createCheckout(input: z.infer<typeof checkoutSchema>) {
    if (!this.isConfigured()) return null
    const base = process.env.NAGAD_BASE_URL ?? "https://api.mynagad.com"
    const res = await fetch(`${base}/remote-payment-gateway-1.0/api/dfs/check-out/initialize`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        accountNumber: process.env.NAGAD_MERCHANT_ID,
        dateTime: new Date().toISOString(),
        sensitiveData: Buffer.from(JSON.stringify({ merchantId: process.env.NAGAD_MERCHANT_ID, orderId: input.orderId, amount: input.amount, currency: input.currency })).toString("base64"),
        orderId: input.orderId,
        amount: String(input.amount),
        currency: input.currency,
      }),
    })
    const json = (await res.json()) as { sensitiveData?: string; redirectUrl?: string }
    if (!json.redirectUrl) return null
    return { redirectUrl: json.redirectUrl, referenceId: input.orderId }
  }
}

class SslCommerzAdapter implements PaymentAdapter {
  id = "sslcommerz"
  isConfigured() {
    return Boolean(process.env.SSLCOMMERZ_STORE_ID && process.env.SSLCOMMERZ_STORE_PASSWORD)
  }
  async createCheckout(input: z.infer<typeof checkoutSchema>) {
    if (!this.isConfigured()) return null
    const base = process.env.SSLCOMMERZ_SANDBOX === "true"
      ? "https://sandbox.sslcommerz.com"
      : "https://securepay.sslcommerz.com"
    const form = new URLSearchParams({
      store_id: process.env.SSLCOMMERZ_STORE_ID!,
      store_passwd: process.env.SSLCOMMERZ_STORE_PASSWORD!,
      total_amount: String(input.amount),
      currency: input.currency,
      tran_id: input.orderId,
      success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/payments/sslcommerz/success?orderId=${input.orderId}`,
      fail_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/payments/sslcommerz/fail?orderId=${input.orderId}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/payments/sslcommerz/cancel?orderId=${input.orderId}`,
      cus_name: input.customerName,
      cus_phone: input.customerPhone,
      cus_email: input.customerEmail ?? "",
    })
    const res = await fetch(`${base}/gwprocess/v4/api.php`, { method: "POST", body: form })
    const json = (await res.json()) as { status?: string; GatewayPageURL?: string }
    if (json.status !== "SUCCESS" || !json.GatewayPageURL) return null
    return { redirectUrl: json.GatewayPageURL, referenceId: input.orderId }
  }
}

class CodAdapter implements PaymentAdapter {
  id = "cod"
  isConfigured() {
    return true
  }
  async createCheckout(input: z.infer<typeof checkoutSchema>) {
    return {
      redirectUrl: `${process.env.NEXT_PUBLIC_SERVER_URL}/order/${input.orderId}`,
      referenceId: input.orderId,
    }
  }
}

const adapters: PaymentAdapter[] = [
  new BkashAdapter(),
  new NagadAdapter(),
  new SslCommerzAdapter(),
  new CodAdapter(),
]

export function getPaymentAdapters() {
  return adapters
}

export function getConfiguredGateways(): string[] {
  return adapters.filter((a) => a.isConfigured()).map((a) => a.id)
}