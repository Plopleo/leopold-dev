import { NextResponse } from "next/server";
import { defaultLocale, locales } from "./app/i18n";

// English by default, French when the browser's preferred language is French.
// Accept-Language: "fr-FR,fr;q=0.9,en;q=0.8" -> ordered by q, first supported wins
function preferredLocale(request) {
  const header = request.headers.get("accept-language") || "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  return ranked.find(({ lang }) => locales.includes(lang))?.lang || defaultLocale;
}

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (lang) => pathname === `/${lang}` || pathname.startsWith(`/${lang}/`)
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (favicon, images…)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
