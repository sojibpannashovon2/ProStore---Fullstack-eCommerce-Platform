import "server-only"

import type { CourierZone } from "@/lib/locations/bd"

export const FREE_SHIPPING_THRESHOLD = 1500

const ZONE_FEES: Record<CourierZone, number> = {
  inside_dhaka: 70,
  sub_dhaka: 100,
  outside_dhaka: 140,
}

export function computeShippingFee(
  subtotalBdt: number,
  zone: CourierZone,
): number {
  if (subtotalBdt >= FREE_SHIPPING_THRESHOLD) return 0
  return ZONE_FEES[zone]
}