import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, hasLocale, type Locale } from "@/i18n/config";

/** Pick the visitor's language: saved choice, then browser preference. */
function getLocale(request: NextRequest): Locale {
  const saved = request.cookies.get("NEXT_LOCALE")?.value;
  if (saved && hasLocale(saved)) return saved;
  const accepted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());
  return accepted.find(hasLocale) ?? defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (first && hasLocale(first)) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Everything except Next internals, the API, the Sanity Studio and files.
  matcher: ["/((?!_next|api|studio|.*\\..*).*)"],
};
