"use server"

import { redirect } from "next/navigation"

export async function registerUser(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const rePassword = String(formData.get("rePassword") ?? "")
  const phone = String(formData.get("phone") ?? "").trim()

  if (!name || !email || !phone || password.length < 6 || password !== rePassword) {
    redirect("/register?error=invalid")
  }

  let response: Response
  try {
    response = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, rePassword, phone }),
      cache: "no-store",
    })
  } catch {
    redirect("/register?error=network")
  }

  if (!response.ok) {
    let detail = ""
    try {
      const body: unknown = await response.json()
      if (body && typeof body === "object" && "message" in body) {
        const message = body.message
        if (typeof message === "string") detail = message.slice(0, 180)
        else if (Array.isArray(message)) detail = message.filter((item): item is string => typeof item === "string").join(" ").slice(0, 180)
      }
    } catch {
      // Keep the status code when the API does not return JSON.
    }
    const params = new URLSearchParams({ error: "signup", status: String(response.status) })
    if (detail) params.set("detail", detail)
    redirect(`/register?${params.toString()}`)
  }

  redirect("/login?registered=1")
}
