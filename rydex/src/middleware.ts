import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 100;

  const currentData = rateLimitMap.get(ip);
  if (!currentData || currentData.resetTime < now) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
  } else {
    if (currentData.count >= maxRequests) {
      return NextResponse.json(
        { error: 'Too many requests, please try again later.' },
        { status: 429 }
      );
    }
    currentData.count++;
  }

  const response = NextResponse.next();
  response.headers.set('X-RateLimit-Limit', maxRequests.toString());
  response.headers.set(
    'X-RateLimit-Remaining',
    (maxRequests - (rateLimitMap.get(ip)?.count || 0)).toString()
  );

  return response;
}

export const config = {
  matcher: '/api/:path*',
};
