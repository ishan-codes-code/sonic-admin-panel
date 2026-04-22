import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const secretKey = process.env.JWT_SECRET || "default-secret";
const key = new TextEncoder().encode(secretKey);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Define protected routes
  // All routes under (dashboard) usually don't have a prefix if they are in a group,
  // but we can assume /admin or just check if it's NOT /sign-in and NOT an API route.
  // The user said "Protect all routes inside (dashboard)". 
  // Let's assume dashboard routes start with /dashboard or are at the root.
  // Actually, a better way is to define what is NOT protected.
  
  const isAuthPage = pathname.startsWith("/sign-in");
  const isApiAuthRoute = pathname.startsWith("/api/auth");
  const isPublicAsset = pathname.includes(".") || pathname.startsWith("/_next");

  if (isAuthPage || isApiAuthRoute || isPublicAsset) {
    return NextResponse.next();
  }

  // 2. Check for token
  const token = request.cookies.get("sonic_auth_token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  try {
    // 3. Verify JWT and Role
    const { payload } = await jwtVerify(token, key);
    
    if (payload.role !== "admin") {
      // If not admin, redirect to sign-in or a forbidden page
      // For now, let's just clear cookie and redirect
      const response = NextResponse.redirect(new URL("/sign-in", request.url));
      response.cookies.delete("sonic_auth_token");
      return response;
    }

    return NextResponse.next();
  } catch (error) {
    // Invalid token
    const response = NextResponse.redirect(new URL("/sign-in", request.url));
    response.cookies.delete("sonic_auth_token");
    return response;
  }
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api/auth|_next/static|_next/image|favicon.ico|sign-in).*)",
  ],
};
