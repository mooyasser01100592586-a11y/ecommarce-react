import Link from "next/link"
import { requestResetCode } from "./actions"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"

export default async function ForgotPassword({ searchParams }: { searchParams: Promise<{ error?: string; status?: string; detail?: string }> }) {
  const { error, status, detail } = await searchParams
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account", href: "/login" }, { label: "Forgot Password" }]} />
      <h1 className="mb-2 text-3xl font-bold">Forgot password?</h1>
      <p className="mb-8 text-muted-foreground">Enter your email and we’ll send you a reset code.</p>
      <form action={requestResetCode} className="space-y-5">
        <label className="block space-y-2 text-sm font-medium">Email
          <input name="email" type="email" autoComplete="email" required className="w-full rounded-lg border bg-white px-3 py-2.5 text-black" />
        </label>
        {error && <p role="alert" className="text-sm text-destructive">{error === "invalid" ? "Enter your email address." : error === "network" ? "Could not connect to the password recovery service. Try again." : `The service could not send a reset code${status ? ` (${status})` : ""}.${detail ? ` ${detail}` : " Try again."}`}</p>}
        <button className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground">Send reset code</button>
      </form>
      <p className="mt-6 text-sm"><Link className="underline" href="/login">Back to login</Link></p>
    </main>
  )
}
