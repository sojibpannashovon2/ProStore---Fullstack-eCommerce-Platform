import { NextResponse } from "next/server"

import { prisma } from "@/db/prisma"
import { SERVER_URL } from "@/constants"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

export async function GET() {
  const baseUrl = SERVER_URL.replace(/\/$/, "")
  const rate = Number(process.env.NEXT_PUBLIC_USD_TO_BDT_RATE ?? 123)

  const products = await prisma.product.findMany({
    where: { isApproved: true, isArchived: false, isDeleted: false },
    select: {
      id: true,
      name: true,
      description: true,
      slug: true,
      images: true,
      price: true,
      stock: true,
      brand: true,
    },
    orderBy: { updatedAt: "desc" },
    take: 50_000,
  })

  const items = products
    .map((product) => {
      const priceBdt = (Number(product.price) * rate).toFixed(2)
      const availability =
        product.stock > 0 ? "in_stock" : "out_of_stock"
      const image = product.images?.[0]
        ? new URL(product.images[0], baseUrl).toString()
        : ""
      return `    <item>
      <id>${escapeXml(product.id)}</id>
      <title>${escapeXml(product.name)}</title>
      <description>${escapeXml(product.description.slice(0, 500))}</description>
      <link>${escapeXml(`${baseUrl}/product/${product.slug}`)}</link>
      <image_link>${escapeXml(image)}</image_link>
      <availability>${availability}</availability>
      <price>${priceBdt} BDT</price>
      <condition>new</condition>
      <brand>${escapeXml(product.brand)}</brand>
    </item>`
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Kinora</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>Kinora product feed for Google Merchant Center</description>
${items}
  </channel>
</rss>`

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  })
}