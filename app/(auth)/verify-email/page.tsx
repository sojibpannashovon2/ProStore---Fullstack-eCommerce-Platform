"use client"

import { useActionState, useEffect, useState } from "react"

import { verifyEmail } from "@/lib/actions/auth.actions"

type Params = { token?: string; id?: string }

export default function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<Params>
}) {
  const [state, action, pending] = useActionState(verifyEmail, null)
  const [values, setValues] = useState({ token: "", id: "" })

  useEffect(() => {
    searchParams.then((sp) =>
      setValues({ token: sp.token ?? "", id: sp.id ?? "" }),
    )
  }, [searchParams])

  return (
    <div className="wrapper mx-auto max-w-md space-y-6 py-10">
      <h1 className="h2-bold">Verify email</h1>
      <form action={action} className="space-y-4">
        <input type="hidden" name="token" value={values.token} />
        <input type="hidden" name="id" value={values.id} />
        <button
          type="submit"
          disabled={pending}
          className="h-10 w-full rounded-md bg-primary text-primary-foreground"
        >
          {pending ? "Verifying..." : "Verify email"}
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