import { getToken } from 'next-auth/jwt'
import { withAuth } from 'next-auth/middleware'
import { NextFetchEvent, NextRequest, NextResponse } from 'next/server'

export default async function middleware(req: NextRequest, event: NextFetchEvent) {
  const token = await getToken({ req })
  const isAuthenticated = !!token

  // if (req.nextUrl.pathname.startsWith('/api/auth/signin') || req.nextUrl.pathname.startsWith('/api/auth/signout') || req.nextUrl.pathname.startsWith('/api/auth/verify-request')) {
  //   return NextResponse.redirect(new URL('/', req.url))
  // }

  if (req.nextUrl.pathname.startsWith('/signin') && isAuthenticated) {
    return NextResponse.redirect(new URL(['admin', 'provider'].includes(token.role || '') ? token.role || '/' : '/', req.url))
  }

  const authMiddleware = await withAuth({
    pages: {
      signIn: '/signin',
    },
    callbacks: {
      authorized({ req, token }) {
        // `/provider` requires provider role
        if (req.nextUrl.pathname === '/provider') {
          return token?.role === 'provider'
        }

        // `/admin` requires admin role
        if (req.nextUrl.pathname === '/admin') {
          return token?.role === 'admin'
        }

        return !!token
      },
    },
  })

  // @ts-expect-error
  return authMiddleware(req, event)
}

export const config = {
  matcher: [
    '/admin',
    '/provider',
    '/user',
    // '/api/auth/signin',
    // '/api/auth/signout',
    // '/api/auth/verify-request'
  ]
}