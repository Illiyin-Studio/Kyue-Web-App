import { withAuth } from "next-auth/middleware"

// middleware is applied to all routes, use conditionals to select

// TODO: Add custom redirection for admin and provider. Example: admin redirected to '/admin/signin' and provider redirected to '/provider/signin'

export default withAuth(
  async function middleware(req) {
    // const token = await getToken({ req })
  },
  {
    callbacks: {
      authorized: ({ req, token }) => {
        // `/admin` requires admin role
        if (req.nextUrl.pathname.startsWith('/admin/signin')) return !token
        if (req.nextUrl.pathname.startsWith('/admin')) return token?.role === 'admin'


        // `/provider` requires provider role
        if (req.nextUrl.pathname.startsWith('/provider/signin')) return !token
        if (req.nextUrl.pathname.startsWith('/provider')) return token?.role === 'provider'

        return true
      }
    }
  }
)