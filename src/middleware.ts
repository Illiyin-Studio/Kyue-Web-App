import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export { default } from 'next-auth/middleware'

export const config = { matcher: ['/user/:path*', '/provider/:path*', '/admin/:path*'] }

export async function middleware(req: NextRequest) {
  const token = await getToken({ req })
  const origin = req.nextUrl.origin
  const isUser = token?.role === 'user'
  const isProvider = token?.role === 'provider'
  const isAdmin = token?.role === 'admin'

  // TODO: Enable and update these middlewares when slicing phase is done

  // // Customer
  // if (req.nextUrl.pathname.startsWith('/user') && !isUser) return NextResponse.redirect(origin + '/signin')

  // Provider
  if (req.nextUrl.pathname.startsWith('/provider') && !['/provider/signin', '/provider/signup', '/provider/verify', '/provider/setup', '/provider/forgot-password', '/provider/reset-password'].filter((excluded) => req.nextUrl.pathname.startsWith(excluded)).length && !isProvider) return NextResponse.redirect(origin + '/provider/signin')

  // // Administrator
  // if (req.nextUrl.pathname.startsWith('/admin') && !['/admin/signin'].filter((excluded) => req.nextUrl.pathname.startsWith(excluded)).length && !isAdmin) return NextResponse.redirect(origin + '/admin/signin')
}