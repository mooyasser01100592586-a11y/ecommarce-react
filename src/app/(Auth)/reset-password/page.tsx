import Link from "next/link"
import PasswordInput from "@/src/components/mycomponents/PasswordInput"
import { resetPassword } from "../forgot-password/actions"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"

export default async function ResetPassword({ searchParams }: { searchParams: Promise<{ email?: string; error?: string; status?: string; detail?: string }> }) {
  const { email = "", error, status, detail } = await searchParams
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account", href: "/login" }, { label: "Forgot Password", href: "/forgot-password" }, { label: "Reset Password" }]} />
      <h1 className="mb-2 text-3xl font-bold">Set a new password</h1>
      <p className="mb-8 text-muted-foreground">Choose a new password for your account.</p>
      <form action={resetPassword} className="space-y-5">
        <input type="hidden" name="email" value={email} />
        <label className="block space-y-2 text-sm font-medium">New password
          <PasswordInput name="password" autoComplete="new-password" minLength={6} />
        </label>
        <label className="block space-y-2 text-sm font-medium">Confirm new password
          <PasswordInput name="rePassword" autoComplete="new-password" minLength={6} />
        </label>
        {error && <p role="alert" className="text-sm text-destructive">{error === "invalid" ? "Use at least 6 characters and make sure both passwords match." : error === "network" ? "Could not connect to the password service. Try again." : `The password could not be reset${status ? ` (${status})` : ""}.${detail ? ` ${detail}` : " Try again."}`}</p>}
        <button className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground">Save new password</button>
      </form>
      <p className="mt-6 text-sm"><Link className="underline" href="/login">Back to login</Link></p>
    </main>
  )
}
