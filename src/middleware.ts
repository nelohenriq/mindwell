import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(req) {
    console.log('Middleware: Processing request for', req.nextUrl.pathname)
    // Add any additional middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Protect all routes except auth pages
        const { pathname } = req.nextUrl
        console.log('Middleware: Checking authorization for', pathname)
        console.log('Middleware: Token present:', !!token)

        // Allow access to auth pages
        if (pathname.startsWith('/auth/')) {
          console.log('Middleware: Allowing access to auth page')
          return true
        }

        // Allow access to public pages
        if (pathname === '/' || pathname.startsWith('/about') || pathname.startsWith('/privacy') || pathname.startsWith('/terms')) {
          console.log('Middleware: Allowing access to public page')
          return true
        }

        // Require authentication for all other pages
        const isAuthorized = !!token
        console.log('Middleware: Authorization result for protected page:', isAuthorized)
        return isAuthorized
      },
    },
  }
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth.js routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|public/).*)',
  ],
}