import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const currentUser = request.cookies.get("firebaseToken")?.value;
  const { pathname } = request.nextUrl;

  // Allow access to login and signup
  if (pathname === "/platform/login" || pathname === "/platform/signup") {
    return NextResponse.next();
  }

  // Block access to other /platform routes if no token is found
  if (!currentUser && pathname.startsWith("/platform")) {
    return NextResponse.redirect(new URL("/platform/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/platform/:path*"],
};
