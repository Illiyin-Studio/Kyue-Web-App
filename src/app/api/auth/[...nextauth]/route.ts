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
        role: { label: "Role", type: "text" },
      },
      async authorize(credentials, req) {
        try {
          const res = await fetch(`${BASE_URL}/${credentials?.role === 'provider' ? 'partner' : 'customer'}/login`, {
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
            return { ...data, id: data?.id, uuid: data?.uuid, name: data?.fullname, role: credentials?.role === 'provider' ? 'provider' : 'user' }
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
            return { ...data, id: data?.id_customer, uuid: data?.uuid, name: data?.fullname, role: 'user' }
          }

          throw "User not found"
        } catch (error) {
          throw new Error(typeof error === 'string' ? error : JSON.stringify(error))
        }
      },
    }),
    CredentialsProvider({
      id: "providerStore",
      name: "Provider Sign Up",
      type: "credentials",
      credentials: {
        email: { label: 'Email Address', type: 'text' },
        company_name: { label: 'Company Name', type: 'text' },
        address: { label: 'Company Address', type: 'text' },
        postcode: { label: 'Postcode', type: 'text' },
        city: { label: 'City', type: 'text' },
        country: { label: 'Country', type: 'text' },
        fullname: { label: 'Full Name', type: 'text' },
        phone: { label: 'Phone', type: 'text' },
        password: { label: 'Password', type: 'text' },
        latitude: { label: 'Latitude', type: 'text' },
        longitude: { label: 'Longitude', type: 'text' },
      },
      async authorize(credentials, req) {
        try {
          const res = await fetch(`${BASE_URL}/partner/store`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials?.email,
              company_name: credentials?.company_name,
              address: credentials?.address,
              postcode: credentials?.postcode,
              city: credentials?.city,
              country: credentials?.country,
              fullname: credentials?.fullname,
              phone: credentials?.phone,
              password: credentials?.password,
              latitude: credentials?.latitude,
              longitude: credentials?.longitude,
            }),
          })

          const { data, errors } = await res.json()

          if (errors) throw errors

          if (res.ok && data) {
            return { ...data, id: data?.id_partner, uuid: data?.uuid, name: data?.fullname, role: 'provider' }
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
        token.id = user.id
        token.uuid = user.uuid
        token.accessToken = user.token
        token.role = user.role
        token.newUser = user.new_user
        token.fillHearAbout = user.fill_hear_about
        token.uuid = user.uuid
      }

      return token
    },
    async session({ session, token }) {
      return {
        user: {
          ...session.user,
          accessToken: token.accessToken,
          id: token.id,
          uuid: token.uuid,
          role: token.role,
          newUser: token.newUser,
          fillHearAbout: token.fillHearAbout
        },
        expires: session.expires,
      }
    },
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
