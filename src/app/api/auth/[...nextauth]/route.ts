import NextAuth, { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN

// For more information on each option (and a full list of options) go to
// https://next-auth.js.org/configuration/options
export const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV !== "production",
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24, // 1 day
  },
  // TODO: Disable unbranded authentication pages by NextAuth.js (Do this later, not priority)
  pages: {
    signIn: '/signin',
    signOut: '/',
    error: '/auth/error', // Error code passed in query string as ?error=
    verifyRequest: '/', // (used for check email message)
  },
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      type: "credentials",
      credentials: {
        email: { label: "Email Address", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        try {
          const res = await fetch(`${BASE_URL}/customer/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password
            }),
          })

          const { data, errors } = await res.json()

          if (errors) throw errors

          if (res.ok && data) {
            return { ...data, role: 'user' }
          }

          throw "User not found"
        } catch (error) {
          throw new Error(typeof error === 'string' ? error : JSON.stringify(error))
        }
      },
    }),
    CredentialsProvider({
      id: "verify",
      name: "Verify",
      type: "credentials",
      credentials: {
        token: { label: "Token", type: "text" },
        code: { label: "Code", type: "text" },
      },
      async authorize(credentials, req) {
        try {
          const res = await fetch(`${BASE_URL}/customer/email-verification/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              token: credentials?.token,
              code: credentials?.code,
            }),
          })

          const { data, errors } = await res.json()

          if (errors) throw errors

          if (res.ok && data) {
            return { ...data, role: 'user' }
          }

          throw "User not found"
        } catch (error) {
          throw new Error(typeof error === 'string' ? error : JSON.stringify(error))
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account, profile, isNewUser }) {
      if (user) {
        token.id = user.id_customer
        token.accessToken = user.token
        token.role = user.role
        token.newUser = user.new_user
      }

      return token
    },
    async session({ session, token }) {
      return {
        user: {
          ...session.user,
          accessToken: token.accessToken,
          id: token.id,
          role: token.role,
          newUser: token.newUser
        },
        expires: session.expires,
      }
    },
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
