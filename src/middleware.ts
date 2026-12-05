import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const host = req.headers.get('host') || ''
  const url = req.nextUrl.clone()

  // Ignora rotas internas, api e painel admin do Payload
  if (
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/api') ||
    url.pathname.startsWith('/_next') ||
    url.pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Extrai subdomínio ex: "sc" de "sc.maisperto.com.br"
  const hostname = host.split(':')[0]
  const parts = hostname.split('.')

  if (parts.length >= 3 && parts[0] !== 'www' && parts[0] !== 'cms') {
    const stateUf = parts[0].toLowerCase()
    url.pathname = `/${stateUf}${url.pathname === '/' ? '' : url.pathname}`
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
