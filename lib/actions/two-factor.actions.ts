"use server"

import { z } from "zod"

import type { ActionReturn } from "@/types"

import { prisma } from "@/db/prisma"
import { getCurrentUser } from "@/lib/auth-guard"
import { generateTotpSecret, otpauthUrl, verifyTotp } from "@/lib/auth/totp"
import { formatError } from "@/lib/utils"

async function requireAdminActor() {
  const actor = await getCurrentUser()
  if (!actor || (actor.role !== "admin" && actor.role !== "super_admin")) {
    throw new Error("Two-factor setup requires an admin account")
  }
  return actor
}

export async function setupTwoFactor(): Promise<{
  success: boolean
  message: string
  secret?: string
  otpauthUrl?: string
}> {
  try {
    const actor = await requireAdminActor()
    const secret = generateTotpSecret()
    await prisma.user.update({
      where: { id: actor.id },
      data: { twoFactorSecret: secret, twoFactorEnabled: false },
    })
    const record = await prisma.user.findUnique({
      where: { id: actor.id },
      select: { email: true },
    })
    return {
      success: true,
      message: "Scan the QR code with your authenticator app",
      secret,
      otpauthUrl: otpauthUrl(secret, record?.email ?? actor.id),
    }
  } catch (error) {
    return { success: false, message: formatError(error) }
  }
}

export async function verifyTwoFactor(
  token: string,
): Promise<ActionReturn> {
  try {
    const actor = await requireAdminActor()
    const record = await prisma.user.findUnique({
      where: { id: actor.id },
      select: { twoFactorSecret: true },
    })
    if (!record?.twoFactorSecret)
      return { success: false, message: "Start setup first" }
    if (!verifyTotp(record.twoFactorSecret, token))
      return { success: false, message: "Invalid code" }
    await prisma.user.update({
      where: { id: actor.id },
      data: { twoFactorEnabled: true },
    })
    return { success: true, message: "Two-factor authentication enabled" }
  } catch (error) {
    return { success: false, message: formatError(error) }
  }
}

export async function disableTwoFactor(
  token: string,
): Promise<ActionReturn> {
  try {
    const actor = await requireAdminActor()
    const record = await prisma.user.findUnique({
      where: { id: actor.id },
      select: { twoFactorSecret: true },
    })
    if (!record?.twoFactorSecret || !verifyTotp(record.twoFactorSecret, token))
      return { success: false, message: "Invalid code" }
    await prisma.user.update({
      where: { id: actor.id },
      data: { twoFactorEnabled: false, twoFactorSecret: null },
    })
    return { success: true, message: "Two-factor authentication disabled" }
  } catch (error) {
    return { success: false, message: formatError(error) }
  }
}
