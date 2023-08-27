import NextAuth, { DefaultSession, DefaultUser } from "next-auth"

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
  */
  interface Session {
    user: {
      /** The user's role */
      role?: 'user' | 'admin' | 'provider'
      /** The user's access token */
      accessToken?: any
      /** Indicator of new user */
      newUser?: boolean
    } & DefaultUser
  }

  /**
   * The shape of the returned object in the OAuth providers' profile callback, available in the jwt and session callbacks, or the second parameter of the session callback, when using a database.
   */
  interface User {
    token?: any
    id_customer?: string | number
    role?: 'user' | 'admin' | 'provider'
    new_user?: boolean
    newUser?: boolean
  }
}

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT {
    /** The user's role */
    role?: 'user' | 'admin' | 'provider'
    /** The user's access token */
    accessToken?: any
    /** Indicator of new user */
    newUser?: boolean
  }
}