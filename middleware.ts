import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const { pathname } = req.nextUrl

    if (
      pathname.startsWith('/admin') ||
      pathname.startsWith('/agent') ||
      pathname.startsWith('/profile') || 
      pathname.startsWith('/dashboard') ||
      pathname.startsWith('/mes-annonces')
    ) {
      if (!token) {
        return NextResponse.redirect(new URL('/login', req.url))
      }
    }

    // Routes protégées par rôle
    if (pathname.startsWith('/admin')) {
      if (token?.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/unauthorized', req.url))
      }
    }

    if (pathname.startsWith('/agent')) {
      if (token?.role !== 'AGENT' && token?.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/unauthorized', req.url))
      }
    }

    // Routes qui nécessitent une authentification
    if (pathname.startsWith('/profile') || 
        pathname.startsWith('/dashboard') ||
        pathname.startsWith('/mes-annonces')) {
      if (!token) {
        return NextResponse.redirect(new URL('/login', req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl
        
        // Ces routes nécessitent une authentification
        if (pathname.startsWith('/admin') || 
            pathname.startsWith('/agent') || 
            pathname.startsWith('/profile') || 
            pathname.startsWith('/dashboard') ||
            pathname.startsWith('/mes-annonces')) {
          return !!token
        }
        
        return true
      },
    },
  }
)

export const config = {
  matcher: [
    '/admin/:path*',
    '/agent/:path*',
    '/profile/:path*',
    '/dashboard/:path*',
    '/mes-annonces/:path*'
  ]
}
