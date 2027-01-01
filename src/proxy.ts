import { type NextRequest, NextResponse } from "next/server";

import { readToken, SESSION_COOKIE } from "@/lib/auth/token";
import { sessionSecret } from "@/lib/env";

/** Sends visitors without a valid session to sign in. Pages check again themselves. */
export function proxy(request: NextRequest) {
  const secret = sessionSecret();
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (secret && readToken(token, secret) !== null) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: ["/((?!login|_next/static|_next/image|icon.svg|robots.txt).*)"],
};
