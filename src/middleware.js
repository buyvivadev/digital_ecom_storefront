import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'

const locales = ['en', 'en-US', 'es', 'fr', 'nl-NL']
const defaultLocale = 'en'
const protectedRoutes = ['/user', '/order', '/checkout']

// First visit (no language chosen yet) shows Thai. Once the visitor picks a language in the switcher,
// their "_lang" cookie is kept and never overwritten here.
const DEFAULT_LANG = 'th'
const LANG_COOKIE = '_lang'

const nextWithDefaultLang = (request) => {
  if (request.cookies.get(LANG_COOKIE)?.value) return NextResponse.next()

  // Also set it on this request, so server components rendering this very first page already read Thai
  request.cookies.set(LANG_COOKIE, DEFAULT_LANG)
  const response = NextResponse.next({ request: { headers: request.headers } })
  response.cookies.set(LANG_COOKIE, DEFAULT_LANG, {
    path: '/',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365,
  })
  return response
}

const publicOrigin = (request) => {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || request.nextUrl.host
  const proto = (request.headers.get('x-forwarded-proto') || request.nextUrl.protocol.replace(':', '')).split(',')[0].trim()
  return `${proto}://${host.split(',')[0].trim()}`
}

export async function middleware(request) {
  const { pathname } = request.nextUrl

  // Skip internal and static assets
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/images')
  ) {
    return NextResponse.next()
  }

  const pathnameParts = pathname.split('/')

  const currentLocale = locales.includes(pathnameParts[1]) ? pathnameParts[1] : defaultLocale

  // Build path without locale
  const pathAfterLocale = locales.includes(pathnameParts[1])
    ? `/${pathnameParts.slice(2).join('/')}`
    : pathname

  // ✅ allow reset password page without login
  if (pathAfterLocale.startsWith('/user/forget-password')) {
    return nextWithDefaultLang(request)
  }

  const isProtected = protectedRoutes.some((route) => pathAfterLocale.startsWith(route))

  if (isProtected && !pathAfterLocale.startsWith('/auth')) {
    const userInfo = await getToken({ req: request })

    if (!userInfo) {
      return NextResponse.redirect(new URL('/auth/login', publicOrigin(request)))
    }
  }

  return nextWithDefaultLang(request)
}

export const config = {
  matcher: ['/((?!_next|favicon.ico|api|images).*)'],
}
