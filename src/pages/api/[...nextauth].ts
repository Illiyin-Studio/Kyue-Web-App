import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN;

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
  // pages: {
  //   signIn: '/auth/signin',
  //   signOut: '/auth/signout',
  //   error: '/auth/error', // Error code passed in query string as ?error=
  //   verifyRequest: '/auth/verify-request', // (used for check email message)
  //   newUser: '/?new-user=true' // New users will be directed here on first sign in (leave the property out if not of interest)
  // },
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
              password: credentials?.password,
            }),
          });

          const { data, errors } = await res.json();

          if (errors) throw errors;

          if (res.ok && data) {
            return data;
          }

          throw "User not found";
        } catch (error) {
          throw error;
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
          const res = await fetch(`${BASE_URL}/customer/login-by-verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              token: credentials?.token,
              code: credentials?.code,
            }),
          });

          const { data, errors } = await res.json();

          if (errors) throw errors;

          if (res.ok && data) {
            return data;
          }

          throw "User not found";
        } catch (error) {
          throw error;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account, profile, isNewUser }) {
      if (user) {
        token.accessToken = user.token;
      }

      return token;
    },
    async session({ session, token }) {
      return {
        user: { ...session.user, accessToken: token.accessToken },
        expires: session.expires,
      };
    },
  },
};

export default NextAuth(authOptions);
