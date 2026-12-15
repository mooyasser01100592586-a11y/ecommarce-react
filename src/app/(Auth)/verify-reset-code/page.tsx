import Link from "next/link"
import { verifyResetCode } from "../forgot-password/actions"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"

export default async function VerifyResetCode({ searchParams }: { searchParams: Promise<{ email?: string; error?: string; status?: string; detail?: string }> }) {
  const { email = "", error, status, detail } = await searchParams
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account", href: "/login" }, { label: "Forgot Password", href: "/forgot-password" }, { label: "Verify Code" }]} />
      <h1 className="mb-2 text-3xl font-bold">Verify reset code</h1>
      <p className="mb-8 text-muted-foreground">Enter the code sent to your email address.</p>
      <form action={verifyResetCode} className="space-y-5">
        <input type="hidden" name="email" value={email} />
        <label className="block space-y-2 text-sm font-medium">Reset code
          <input name="resetCode" inputMode="numeric" autoComplete="one-time-code" required className="w-full rounded-lg border bg-white px-3 py-2.5 text-black" />
        </label>
        {error && <p role="alert" className="text-sm text-destructive">{error === "invalid" ? "Enter the reset code from your email." : error === "network" ? "Could not connect to the verification service. Try again." : `The code could not be verified${status ? ` (${status})` : ""}.${detail ? ` ${detail}` : " Check the code and try again."}`}</p>}
        <button className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground">Verify code</button>
      </form>
      <p className="mt-6 text-sm"><Link className="underline" href="/forgot-password">Request another code</Link></p>
    </main>
  )
}
