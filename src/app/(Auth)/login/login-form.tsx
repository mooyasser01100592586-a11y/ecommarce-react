"use client"

import { signIn } from "next-auth/react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { FormEvent, useState } from "react"
import PasswordInput from "@/src/components/mycomponents/PasswordInput"

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const passwordReset = searchParams.get("passwordReset") === "1"
  const registered = searchParams.get("registered") === "1"
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setPending(true)
    const form = new FormData(event.currentTarget)
    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    })
    setPending(false)
    if (result?.error) {
      setError("The email or password is incorrect.")
      return
    }
    const destination = searchParams.get("callbackUrl")
    router.replace(destination?.startsWith("/") ? destination : "/")
    router.refresh()
  }

  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold">Login</h1>
      <p className="mb-8 text-muted-foreground">Enter your account details to continue.</p>
      {passwordReset && <p role="status" className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">Your password was reset. Sign in with your new password.</p>}
      {registered && <p role="status" className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">Your account was created. You can sign in now.</p>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block space-y-2 text-sm font-medium">Email
          <input name="email" type="email" autoComplete="email" required className="auth-input w-full rounded-lg border border-black bg-white px-3 py-2.5 text-black placeholder:text-gray-500" />
        </label>
        <label className="block space-y-2 text-sm font-medium">Password
          <PasswordInput name="password" autoComplete="current-password" />
        </label>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <button disabled={pending} className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground disabled:opacity-60">
          {pending ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="mt-5 text-sm"><Link className="underline" href="/forgot-password">Forgot your password?</Link></p>
      <p className="mt-3 text-sm">Don&apos;t have an account? <Link className="underline" href="/register">Create an account</Link></p>
    </main>
  )
}
