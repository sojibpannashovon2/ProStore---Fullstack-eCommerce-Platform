import type { MetadataRoute } from "next"

import { SERVER_URL } from "@/constants"
import { prisma } from "@/db/prisma"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SERVER_URL.replace(/\/$/, "")
  const products = await prisma.product.findMany({
    where: { isApproved: true, isArchived: false, isDeleted: false },
    select: { slug: true, updatedAt: true },
    orderBy: { updatedAt: "desc" },
    take: 50_000,
  })

  const staticPages = [
    "",
    "/search",
    "/privacy",
    "/terms",
    "/returns",
    "/shipping",
    "/contact",
  ]

  return [
    ...staticPages.map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: (path === "" ? "daily" : "monthly") as
        | "daily"
        | "monthly",
      priority: path === "" ? 1 : 0.6,
    })),
    ...products.map((product) => ({
      url: `${baseUrl}/product/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ]
}
