import { type NextRequest, NextResponse } from "next/server";

import { readToken, SESSION_COOKIE } from "@/lib/auth/token";
import { sessionSecret } from "@/lib/env";

/** Sends visitors without a valid session to sign in. Pages check again themselves. */
export function proxy(request: NextRequest) {
  const secret = sessionSecret();
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (secret && readToken(token, secret) !== null) return NextResponse.next();
  if (request.nextUrl.pathname.startsWith("/api/")) return NextResponse.json({ error: "signed_out" }, { status: 401 });
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  // sw.js and the reminders are asked for by the browser and by Vercel's clock, and neither can sign in.
  matcher: [
    "/((?!login|_next/static|_next/image|icon.svg|apple-icon.png|icons/|manifest.webmanifest|robots.txt|sw.js$|api/reminders/run$).*)",
  ],
};
