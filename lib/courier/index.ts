import "server-only"

import { z } from "zod"

export type CourierProvider = "pathao" | "steadfast" | "redx"

const consignmentSchema = z.object({
  provider: z.enum(["pathao", "steadfast", "redx"]),
  orderId: z.string(),
  customerName: z.string(),
  customerPhone: z.string(),
  address: z.string(),
  district: z.string(),
  amount: z.number().nonnegative(),
  isCod: z.boolean().default(true),
})

export interface CourierAdapter {
  id: CourierProvider
  isConfigured(): boolean
  createConsignment(
    input: z.infer<typeof consignmentSchema>,
  ): Promise<{ trackingId: string } | null>
}

class PathaoAdapter implements CourierAdapter {
  id: CourierProvider = "pathao"
  isConfigured() {
    return Boolean(process.env.PATHOA_CLIENT_ID && process.env.PATHOA_CLIENT_SECRET)
  }
  async createConsignment(input: z.infer<typeof consignmentSchema>) {
    if (!this.isConfigured()) return null
    const base = process.env.PATHOA_BASE_URL ?? "https://courier-api-sandbox.pathao.com"
    const tokenRes = await fetch(`${base}/aladdin/api/v1/issue-token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.PATHOA_CLIENT_ID,
        client_secret: process.env.PATHOA_CLIENT_SECRET,
        username: process.env.PATHOA_USERNAME,
        password: process.env.PATHOA_PASSWORD,
      }),
    })
    const tokenJson = (await tokenRes.json()) as { access_token?: string }
    if (!tokenJson.access_token) return null
    const res = await fetch(`${base}/aladdin/api/v1/orders`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenJson.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        store_id: process.env.PATHOA_STORE_ID,
        merchant_order_id: input.orderId,
        recipient_name: input.customerName,
        recipient_phone: input.customerPhone,
        recipient_address: input.address,
        recipient_city: input.district,
        delivery_type: "normal",
        item_type: "parcel",
        amount: input.amount,
        payment_method: input.isCod ? "cash-on-delivery" : "paid",
      }),
    })
    const json = (await res.json()) as { data?: { consignment_id?: number } }
    const id = json.data?.consignment_id
    return id ? { trackingId: String(id) } : null
  }
}

class SteadfastAdapter implements CourierAdapter {
  id: CourierProvider = "steadfast"
  isConfigured() {
    return Boolean(process.env.STEADFAST_API_KEY && process.env.STEADFAST_SECRET_KEY)
  }
  async createConsignment(input: z.infer<typeof consignmentSchema>) {
    if (!this.isConfigured()) return null
    const base = process.env.STEADFAST_BASE_URL ?? "https://portal.packzy.com/api/v1"
    const res = await fetch(`${base}/create_order`, {
      method: "POST",
      headers: {
        "Api-Key": process.env.STEADFAST_API_KEY!,
        "Secret-Key": process.env.STEADFAST_SECRET_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        invoice: input.orderId,
        recipient_name: input.customerName,
        recipient_phone: input.customerPhone,
        recipient_address: input.address,
        recipient_city: input.district,
        cod_amount: input.isCod ? input.amount : 0,
      }),
    })
    const json = (await res.json()) as { consignment?: { tracking_code?: string } }
    const code = json.consignment?.tracking_code
    return code ? { trackingId: code } : null
  }
}

class RedxAdapter implements CourierAdapter {
  id: CourierProvider = "redx"
  isConfigured() {
    return Boolean(process.env.REDX_API_KEY)
  }
  async createConsignment(input: z.infer<typeof consignmentSchema>) {
    if (!this.isConfigured()) return null
    const base = process.env.REDX_BASE_URL ?? "https://api.redx.com.bd/v1"
    const res = await fetch(`${base}/consignments`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.REDX_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        order_id: input.orderId,
        customer_name: input.customerName,
        customer_phone: input.customerPhone,
        address: input.address,
        district: input.district,
        collection_amount: input.isCod ? input.amount : 0,
      }),
    })
    const json = (await res.json()) as { tracking_id?: string }
    return json.tracking_id ? { trackingId: json.tracking_id } : null
  }
}

const adapters: CourierAdapter[] = [
  new PathaoAdapter(),
  new SteadfastAdapter(),
  new RedxAdapter(),
]

export function getCourierAdapters() {
  return adapters
}

export function getConfiguredCouriers(): CourierProvider[] {
  return adapters.filter((a) => a.isConfigured()).map((a) => a.id)
}