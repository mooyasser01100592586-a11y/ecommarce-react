import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

interface LoginResponse {
  message?: string
  user?: { _id?: string; name?: string; email?: string; role?: string }
  token?: string
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "").trim().toLowerCase()
        const password = String(credentials?.password ?? "")
        if (!email || !password) return null

        try {
          const response = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
            cache: "no-store",
          })
          const data = (await response.json()) as LoginResponse
          if (!response.ok || data.message !== "success" || !data.user || !data.token) return null
          return {
            id: data.user._id ?? email,
            name: data.user.name ?? email,
            email: data.user.email ?? email,
            role: data.user.role,
            accessToken: data.token,
          }
        } catch {
          return null
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken
      session.user.role = token.role
      return session
    },
  },
})
