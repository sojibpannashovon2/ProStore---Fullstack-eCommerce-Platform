"use client"

import { useActionState } from "react"

import { requestPasswordReset } from "@/lib/actions/auth.actions"

export default function ForgotPasswordPage() {
  const [state, action, pending] = useActionState(requestPasswordReset, null)

  return (
    <div className="wrapper mx-auto max-w-md space-y-6 py-10">
      <h1 className="h2-bold">Forgot password</h1>
      <form action={action} className="space-y-4">
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          className="h-10 w-full rounded-md border px-3"
        />
        <button
          type="submit"
          disabled={pending}
          className="h-10 w-full rounded-md bg-primary text-primary-foreground"
        >
          {pending ? "Sending..." : "Send reset link"}
        </button>
      </form>
      {state && (
        <p className={state.success ? "text-green-600" : "text-destructive"}>
          {state.message}
        </p>
      )}
    </div>
  )
}