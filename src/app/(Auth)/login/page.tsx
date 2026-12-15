import { Suspense } from "react"
import LoginForm from "./login-form"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"

export default function Login() {
  return (
    <>
      <div className="mx-auto max-w-md px-6 pt-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account", href: "/login" }, { label: "Sign In" }]} />
      </div>
      <Suspense><LoginForm /></Suspense>
    </>
  )
}
