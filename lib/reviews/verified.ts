import "server-only"

import { prisma } from "@/db/prisma"

export async function hasVerifiedPurchase(
  userId: string,
  productId: string,
): Promise<boolean> {
  const count = await prisma.order.count({
    where: {
      userId,
      isDelivered: true,
      orderitems: { some: { productId } },
    },
  })
  return count > 0
}