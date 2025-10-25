import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PROTECTED_PREFIX = '/dashboard'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname.startsWith(PROTECTED_PREFIX)) {
    const token = req.cookies.get('token')?.value
    if (!token) {
      const url = req.nextUrl.clone()
      url.pathname = '/(public)/connexion'
      return NextResponse.redirect(url)
    }
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*'],
}
