"use client"

import { useRouter } from "next/navigation"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import type { AppRole } from "@/lib/auth-guard"
import type { z } from "zod"

import { createUser } from "@/lib/actions/users.actions"
import { createUserSchema } from "@/lib/validators"
import { canAssignRole } from "@/lib/rbac"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TranslatedText } from "@/components/shared/translated-text"
import { translate, translateMessage } from "@/lib/i18n/translations"
import { useLocale } from "@/providers/locale-provider"

interface CreateUserFormProps {
  actorRole: AppRole
}

const ALL_ROLES = ["super_admin", "admin", "seller", "customer"] as const

export function CreateUserForm({ actorRole }: CreateUserFormProps) {
  const router = useRouter()
  const { locale } = useLocale()

  const form = useForm<z.infer<typeof createUserSchema>>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "customer",
    },
  })

  const assignableRoles = ALL_ROLES.filter((role) =>
    canAssignRole(actorRole, role),
  )

  const onSubmit = async (values: z.infer<typeof createUserSchema>) => {
    const res = await createUser(values)

    if (!res.success) {
      toast.error(translateMessage(locale, res.message))
    } else {
      toast.success(translateMessage(locale, res.message))
      router.push("/admin/users")
    }
  }

  return (
    <Form {...form}>
      <form
        method="POST"
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6"
      >
        {/* Name */}
        <div>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel><TranslatedText text="Name" /></FormLabel>
                <FormControl>
                  <Input placeholder={translate(locale, "Enter user name")} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {/* Email */}
        <div>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel><TranslatedText text="Email" /></FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder={translate(locale, "Enter user email")}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {/* Password */}
        <div>
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel><TranslatedText text="Password" /></FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder={translate(locale, "Enter password")}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {/* Role */}
        <div>
          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel><TranslatedText text="Role" /></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={translate(locale, "Select a role")} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {assignableRoles.map((role) => (
                      <SelectItem key={role} value={role}>
                        <TranslatedText text={role.charAt(0).toUpperCase() + role.slice(1)} />
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex-between mt-6">
          <Button
            type="submit"
            className="w-full"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting
              ? <TranslatedText text="Submitting..." />
              : <TranslatedText text="Create User" />}
          </Button>
        </div>
      </form>
    </Form>
  )
}