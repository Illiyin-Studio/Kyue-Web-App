import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export { default } from 'next-auth/middleware'

export const config = { matcher: ['/account/:path*', '/provider/:path*'] }

export async function middleware(req: NextRequest) {
  const token = await getToken({ req })
  const origin = req.nextUrl.origin
  const isUser = token?.role === 'user'
  const isProvider = token?.role === 'provider'

  // Customer
  if (req.nextUrl.pathname.startsWith('/account') && !isUser) return NextResponse.redirect(origin + '/signin')

  // Public || Provider Only
  if (req.nextUrl.pathname === '/provider') {
    if (isUser) return NextResponse.redirect(origin + '/')
  } else {
    // Provider
    if (req.nextUrl.pathname.startsWith('/provider') && !['/provider/signin', '/provider/signup', '/provider/verify', '/provider/setup', '/provider/forgot-password', '/provider/reset-password','/provider/terms','/provider/privacy','/provider/terms-use'].filter((excluded) => req.nextUrl.pathname.startsWith(excluded)).length && !isProvider) return NextResponse.redirect(origin + '/provider/signin')
  }
}