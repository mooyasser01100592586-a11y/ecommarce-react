"use server"

import { redirect } from "next/navigation"

const API = "https://ecommerce.routemisr.com/api/v1/auth"

async function apiError(response: Response) {
  let detail = ""
  try {
    const body: unknown = await response.json()
    if (body && typeof body === "object" && "message" in body) {
      const message = body.message
      if (typeof message === "string") detail = message.slice(0, 180)
      else if (Array.isArray(message)) detail = message.filter((item): item is string => typeof item === "string").join(" ").slice(0, 180)
    }
  } catch {
    // The API may return an empty or non-JSON error response.
  }
  return new URLSearchParams({ status: String(response.status), ...(detail ? { detail } : {}) }).toString()
}

export async function requestResetCode(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  if (!email) redirect("/forgot-password?error=invalid")

  let response: Response
  try {
    response = await fetch(`${API}/forgotPasswords`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
      cache: "no-store",
    })
  } catch {
    redirect("/forgot-password?error=network")
  }
  if (!response.ok) redirect(`/forgot-password?error=api&${await apiError(response)}`)
  redirect(`/verify-reset-code?email=${encodeURIComponent(email)}`)
}

export async function verifyResetCode(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const resetCode = String(formData.get("resetCode") ?? "").trim()
  if (!email || !resetCode) redirect("/verify-reset-code?error=invalid")

  let response: Response
  try {
    response = await fetch(`${API}/verifyResetCode`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resetCode }),
      cache: "no-store",
    })
  } catch {
    redirect(`/verify-reset-code?email=${encodeURIComponent(email)}&error=network`)
  }
  if (!response.ok) redirect(`/verify-reset-code?email=${encodeURIComponent(email)}&error=api&${await apiError(response)}`)
  redirect(`/reset-password?email=${encodeURIComponent(email)}`)
}

export async function resetPassword(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const rePassword = String(formData.get("rePassword") ?? "")
  if (!email || password.length < 6 || password !== rePassword) {
    redirect(`/reset-password?email=${encodeURIComponent(email)}&error=invalid`)
  }

  let response: Response
  try {
    response = await fetch(`${API}/resetPassword`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, newPassword: password }),
      cache: "no-store",
    })
  } catch {
    redirect(`/reset-password?email=${encodeURIComponent(email)}&error=network`)
  }
  if (!response.ok) redirect(`/reset-password?email=${encodeURIComponent(email)}&error=api&${await apiError(response)}`)
  redirect("/login?passwordReset=1")
}
