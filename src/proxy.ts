import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/lib/i18n/config";

/**
 * Locale routing middleware.
 *
 * - If the URL starts with a known locale segment, pass through.
 * - If it doesn't, redirect to the default locale (es-AR) with the rest
 *   of the path preserved. Detected Accept-Language is honored only on the
 *   root path; deeper paths always default to es-AR to keep redirects
 *   predictable and SEO-friendly.
 * - Skips Next internals, the API, and static files.
 */

const STATIC_SEGMENTS = new Set([
  "_next",
  "api",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
  "icon",
  "apple-icon",
  "opengraph-image",
]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";
  if (STATIC_SEGMENTS.has(firstSegment)) return NextResponse.next();
  if (isLocale(firstSegment)) return NextResponse.next();

  const target = defaultLocale;
  const url = request.nextUrl.clone();
  url.pathname = `/${target}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
