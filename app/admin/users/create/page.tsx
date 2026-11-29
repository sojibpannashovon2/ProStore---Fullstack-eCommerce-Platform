import type { Metadata } from "next"

import { requireAdmin } from "@/lib/auth-guard"

import { CreateUserForm } from "../_components/create-user-form"
import { TranslatedText } from "@/components/shared/translated-text"

export const metadata: Metadata = {
  title: "Create User",
}

export default async function CreateUserPage() {
  const actor = await requireAdmin()

  return (
    <div className="mx-auto max-w-lg space-y-8">
      <h1 className="h2-bold"><TranslatedText text="Create User" /></h1>
      <CreateUserForm actorRole={actor.role} />
    </div>
  )
}