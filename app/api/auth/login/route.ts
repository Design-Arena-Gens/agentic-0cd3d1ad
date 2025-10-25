import { NextResponse } from 'next/server'

export async function POST() {
  // Mock login: set a simple cookie token
  const res = NextResponse.json({ ok: true })
  res.cookies.set('token', 'mock-token', { httpOnly: true, path: '/', maxAge: 60*60*24*7 })
  return res
}

export async function GET() {
  // Mock Google redirect target
  return NextResponse.redirect(new URL('/(public)/connexion', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'))
}
