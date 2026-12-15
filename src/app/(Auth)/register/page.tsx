import Link from "next/link"
import { registerUser } from "./actions"
import PasswordInput from "@/src/components/mycomponents/PasswordInput"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"

export default async function Register({ searchParams }: { searchParams: Promise<{ error?: string; status?: string; detail?: string }> }) {
  const { error, status, detail } = await searchParams
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account", href: "/login" }, { label: "Create Account" }]} />
      <h1 className="mb-2 text-3xl font-bold">Create Account</h1>
      <p className="mb-8 text-muted-foreground">Create your account and start shopping.</p>
      <form action={registerUser} className="space-y-4">
        <label className="block space-y-2 text-sm font-medium">Name
          <input name="name" autoComplete="name" required className="auth-input w-full rounded-lg border border-black bg-white px-3 py-2.5 text-black placeholder:text-gray-500" />
        </label>
        <label className="block space-y-2 text-sm font-medium">Email
          <input name="email" type="email" autoComplete="email" required className="auth-input w-full rounded-lg border border-black bg-white px-3 py-2.5 text-black placeholder:text-gray-500" />
        </label>
        <label className="block space-y-2 text-sm font-medium">Phone Number
          <input name="phone" type="tel" autoComplete="tel" required className="auth-input w-full rounded-lg border border-black bg-white px-3 py-2.5 text-black placeholder:text-gray-500" />
        </label>
        <label className="block space-y-2 text-sm font-medium">Password
          <PasswordInput name="password" autoComplete="new-password" minLength={6} />
        </label>
        <label className="block space-y-2 text-sm font-medium">Confirm Password
          <PasswordInput name="rePassword" autoComplete="new-password" minLength={6} />
        </label>
        {error && <p role="alert" className="text-sm text-destructive">{error === "invalid" ? "راجع البيانات وتأكد أن كلمتي المرور متطابقتان (٦ أحرف على الأقل)." : error === "network" ? "تعذر الاتصال بخدمة التسجيل. تحقق من اتصال الإنترنت وحاول مرة أخرى." : `خدمة التسجيل رفضت الطلب${status ? ` (${status})` : ""}.${detail ? ` السبب: ${detail}` : " راجع البيانات وحاول مرة أخرى."}`}</p>}
        <button className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground">Create Account</button>
      </form>
      <p className="mt-6 text-sm">Already have an account? <Link className="underline" href="/login">Sign in</Link></p>
    </main>
  )
}
