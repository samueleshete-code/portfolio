import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const sessionToken = request.cookies.get("better-auth.session_token")?.value;
  const { pathname } = request.nextUrl;
  const isProtectedRoute = pathname !== "/login";

  if (isProtectedRoute) {
    if (!sessionToken) return NextResponse.redirect(new URL("/login", request.url));
    const apiUrl =
      process.env.API_INTERNAL_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://localhost:3000";
    try {
      const sessionResponse = await fetch(`${apiUrl}/api/auth/me`, {
        headers: { cookie: request.headers.get("cookie") || "" },
        cache: "no-store"
      });
      if (!sessionResponse.ok) {
        return NextResponse.redirect(new URL("/login", request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!login|_next/static|_next/image|favicon.ico|assets/).*)"]
};
