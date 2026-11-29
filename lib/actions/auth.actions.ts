"use server"

import { isRedirectError } from "next/dist/client/components/redirect-error"

import { signIn, signOut } from "@/auth"

import type { ActionReturn } from "@/types"

import { prisma } from "@/db/prisma"

import { hash } from "@/lib/encrypt"
import { formatError } from "@/lib/utils"
import { signInFormSchema, signUpFormSchema } from "@/lib/validators"
import {
  consumeVerificationToken,
  createVerificationToken,
  sendEmail,
} from "@/lib/auth/tokens"

function getCallbackUrl(formData: FormData) {
  const callbackUrl = formData.get("callbackUrl")
  if (typeof callbackUrl !== "string") return "/"

  try {
    const url = new URL(callbackUrl, "http://localhost")
    if (url.origin !== "http://localhost") return "/"

    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return "/"
  }
}

// import { getMyCart } from "./cart.actions"

// Sign in the user with credentials
export async function signInWithCredentials(
  prevState: unknown,
  formData: FormData,
): ActionReturn {
  try {
    const user = signInFormSchema.parse({
      email: formData.get("email"),
      password: formData.get("password"),
    })

    await signIn("credentials", {
      ...user,
      redirectTo: getCallbackUrl(formData),
    })

    return { success: true, message: "Signed in successfully" }
  } catch (error) {
    if (isRedirectError(error)) {
      throw error
    }
    return { success: false, message: "Invalid email or password" }
  }
}

// Sign up user
export async function signUpUser(
  prevState: unknown,
  formData: FormData,
): ActionReturn {
  try {
    const user = signUpFormSchema.parse({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    })

    const plainPassword = user.password

    user.password = await hash(user.password)

    await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: user.password,
      },
    })

    await signIn("credentials", {
      email: user.email,
      password: plainPassword,
      redirectTo: getCallbackUrl(formData),
    })

    return { success: true, message: "User registered successfully" }
  } catch (error) {
    if (isRedirectError(error)) {
      throw error
    }
    return { success: false, message: formatError(error) }
  }
}

// Sign user out
export async function signOutUser() {
  // console.log(callbackUrl)
  // // get current users cart and delete it so it does not persist to next user
  // const currentCart = await getMyCart()

  // if (currentCart?.id) {
  //   await prisma.cart.delete({ where: { id: currentCart.id } })
  // } else {
  //   console.warn("No cart found for deletion.")
  // }
  await signOut()
}

// Request a password reset email
export async function requestPasswordReset(
  prevState: unknown,
  formData: FormData,
): Promise<ActionReturn> {
  try {
    const email = String(formData.get("email") ?? "").trim()
    if (!email) return { success: false, message: "Email is required" }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, isDeleted: true },
    })
    // Always report success to avoid account enumeration.
    if (user && !user.isDeleted) {
      const token = await createVerificationToken(`reset:${user.id}`)
      const link = `${process.env.NEXT_PUBLIC_SERVER_URL}/reset-password?token=${token}&id=${user.id}`
      await sendEmail(
        email,
        "Reset your Kinora password",
        `Use the link below to reset your password (valid 30 minutes):\n${link}`,
      )
    }
    return { success: true, message: "If the email exists, a reset link was sent" }
  } catch (error) {
    if (isRedirectError(error)) throw error
    return { success: false, message: "Could not process request" }
  }
}

// Reset the password using a token
export async function resetPassword(
  prevState: unknown,
  formData: FormData,
): Promise<ActionReturn> {
  try {
    const id = String(formData.get("id") ?? "")
    const token = String(formData.get("token") ?? "")
    const password = String(formData.get("password") ?? "")
    const confirmPassword = String(formData.get("confirmPassword") ?? "")

    if (!id || !token) return { success: false, message: "Invalid reset link" }
    if (password.length < 6) return { success: false, message: "Password too short" }
    if (password !== confirmPassword)
      return { success: false, message: "Passwords don't match" }

    const valid = await consumeVerificationToken(`reset:${id}`, token)
    if (!valid) return { success: false, message: "Reset link expired" }

    await prisma.user.update({
      where: { id },
      data: { password: await hash(password), tokenVersion: { increment: 1 } },
    })
    return { success: true, message: "Password updated. You can sign in now." }
  } catch (error) {
    if (isRedirectError(error)) throw error
    return { success: false, message: "Could not reset password" }
  }
}

// Resend email verification
export async function resendVerificationEmail(
  email: string,
): Promise<ActionReturn> {
  try {
    if (!email) return { success: false, message: "Email is required" }
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, emailVerified: true, isDeleted: true },
    })
    if (!user || user.isDeleted || user.emailVerified)
      return { success: false, message: "Email already verified or not found" }
    const token = await createVerificationToken(`verify:${user.id}`)
    const link = `${process.env.NEXT_PUBLIC_SERVER_URL}/verify-email?token=${token}&id=${user.id}`
    await sendEmail(
      email,
      "Verify your Kinora email",
      `Confirm your email with this link:\n${link}`,
    )
    return { success: true, message: "Verification email sent" }
  } catch {
    return { success: false, message: "Could not send verification email" }
  }
}

// Verify email using a token
export async function verifyEmail(
  prevState: unknown,
  formData: FormData,
): Promise<ActionReturn> {
  try {
    const id = String(formData.get("id") ?? "")
    const token = String(formData.get("token") ?? "")
    if (!id || !token) return { success: false, message: "Invalid verification link" }
    const valid = await consumeVerificationToken(`verify:${id}`, token)
    if (!valid) return { success: false, message: "Verification link expired" }
    await prisma.user.update({
      where: { id },
      data: { emailVerified: new Date() },
    })
    return { success: true, message: "Email verified" }
  } catch {
    return { success: false, message: "Could not verify email" }
  }
}
