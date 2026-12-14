import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, type Locale } from "@/i18n/config";

/** Picks the first supported language from the Accept-Language header. */
function detectLocale(header: string | null): Locale {
  const preferred = (header ?? "")
    .split(",")
    .map((part) => part.trim().split(";")[0].toLowerCase());
  for (const tag of preferred) {
    if (tag.startsWith("ja")) return "ja";
    if (tag.startsWith("en")) return "en";
  }
  return defaultLocale;
}

// Only "/" needs a redirect; /en and /ja are real routes.
export function proxy(request: NextRequest) {
  const locale = detectLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/"] };
