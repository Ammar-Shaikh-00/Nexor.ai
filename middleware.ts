import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "www.mindversa.dev";

/** Force one host + no trailing slash so Google sees a single canonical URL. */
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";
  let redirect = false;

  // Apex → www (also covers accidental non-www in preview-like hosts)
  if (host === "mindversa.dev") {
    url.protocol = "https:";
    url.host = CANONICAL_HOST;
    url.port = "";
    redirect = true;
  }

  // Strip trailing slash (except homepage)
  if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.replace(/\/+$/, "");
    redirect = true;
  }

  if (redirect) {
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Skip Next internals and static assets.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)",
  ],
};
