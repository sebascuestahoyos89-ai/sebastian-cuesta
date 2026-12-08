import { NextResponse, type NextRequest } from "next/server";

/** English public URLs stay unchanged; /en is an internal rendering segment only. */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/es" || pathname.startsWith("/es/")) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/en" + (pathname === "/" ? "" : pathname);
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!api|_next|opengraph-image|.*\\..*).*)"] };
