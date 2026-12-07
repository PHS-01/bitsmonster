import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

const PROTECTED_PATTERNS = [
  /^\/monsters\/my(\/|$)/,
  /^\/monsters\/new(\/|$)/,
  /^\/monsters\/[^/]+\/edit(\/|$)/,
];

function isProtectedRoute(pathname) {
  return PROTECTED_PATTERNS.some((pattern) => pattern.test(pathname));
}

function copyCookies(source, target) {
  source.cookies.getAll().forEach((cookie) => {
    target.cookies.set(cookie);
  });
  return target;
}

export async function updateSession(request) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  const { pathname, search } = request.nextUrl;

  if (!user && isProtectedRoute(pathname)) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/auth";
    loginUrl.search = `?next=${encodeURIComponent(pathname + search)}`;

    return copyCookies(supabaseResponse, NextResponse.redirect(loginUrl));
  }

  if (user && pathname === "/auth") {
    const homeUrl = request.nextUrl.clone();
    homeUrl.pathname = "/";
    homeUrl.search = "";

    return copyCookies(supabaseResponse, NextResponse.redirect(homeUrl));
  }

  return supabaseResponse;
}
