import { NextResponse, type NextRequest } from "next/server";

// Cheap edge check: only cookie presence. Pages and API routes validate the
// session against the database themselves.
export function middleware(request: NextRequest) {
  if (!request.cookies.has("parket_session")) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/map/:path*", "/park/:path*", "/admin/:path*"]
};
