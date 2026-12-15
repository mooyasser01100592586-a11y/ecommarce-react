"use client"

import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

interface PasswordInputProps {
  name: string
  autoComplete: string
  minLength?: number
  required?: boolean
}

export default function PasswordInput({
  name,
  autoComplete,
  minLength,
  required = true,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <input
        name={name}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        minLength={minLength}
        required={required}
        className="auth-input w-full rounded-lg border border-black bg-white px-3 py-2.5 pr-11 text-black placeholder:text-gray-500"
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-600 hover:text-black"
      >
        {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
      </button>
    </div>
  )
}
