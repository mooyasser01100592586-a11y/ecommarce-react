import "next-auth"
import "next-auth/jwt"

declare module "next-auth" {
  interface User {
    accessToken?: string
    role?: string
  }
  interface Session {
    accessToken?: string
    user: { role?: string } & NonNullable<Session["user"]>
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string
    role?: string
  }
}
