import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'neoatom-super-secret-jwt-key-min-32-chars-long-2026-production';

/**
 * High-Speed Edge WebCrypto JWT verification (Zero-dependency, sub-millisecond)
 */
async function verifyAdminJwtEdge(token: string): Promise<boolean> {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    const [h, p, s] = parts;

    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(JWT_SECRET),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const data = enc.encode(`${h}.${p}`);
    const base64 = s.replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const binary = atob(pad);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const isValid = await crypto.subtle.verify('HMAC', key, bytes, data);
    if (!isValid) return false;

    const payloadJson = atob(p.replace(/-/g, '+').replace(/_/g, '/'));
    const payload = JSON.parse(payloadJson);
    if (payload.exp && Date.now() >= payload.exp * 1000) return false;

    const role = (payload.role || '').toUpperCase();
    if (!['ADMIN', 'MANAGER', 'STAFF', 'SUPER_ADMIN'].includes(role)) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);

  // 1. Guard Admin Management Pages
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    const adminToken = request.cookies.get('admin_token')?.value;
    const isAuthed = adminToken ? await verifyAdminJwtEdge(adminToken) : false;

    if (!isAuthed) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 2. Guard Admin API Endpoints
  if (pathname.startsWith('/api/admin') && !pathname.startsWith('/api/admin/auth')) {
    const adminToken =
      request.cookies.get('admin_token')?.value ||
      request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');

    const isAuthed = adminToken ? await verifyAdminJwtEdge(adminToken) : false;

    if (!isAuthed) {
      return NextResponse.json(
        { error: 'Unauthorized: Valid admin privileges required' },
        { status: 401 }
      );
    }
  }

  // 3. Build response with security headers
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // End-to-End Hardened Security Headers
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.headers.set('Permissions-Policy', 'camera=(self), microphone=(self), geolocation=()');

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
