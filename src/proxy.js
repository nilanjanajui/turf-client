import { NextResponse } from "next/server";

// Runs on the server BEFORE a private page loads.
// No login cookie -> go to /login, remembering where the user wanted to go.
// (This only checks the cookie exists; the Express server verifies the JWT
// on every API call, so a fake cookie gets no data.)
export function proxy(request) {
  if (request.cookies.has("token")) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("redirect", pathname + search);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/payment/:path*"],
};
