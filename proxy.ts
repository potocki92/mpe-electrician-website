import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isAdminOwner } from "@/lib/auth/admin-owner";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  // A verified user, never client-supplied identity or an unverified cookie.
  let allowed = false;
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    allowed = !error && isAdminOwner(user);
  } catch {
    // Authentication provider temporarily unavailable: fail closed.
  }
  const login = request.nextUrl.pathname === "/admin/login";
  // Recovery is public, but returns no customer data and requires the verified owner session to update the password.
  const recovery = request.nextUrl.pathname === "/admin/recovery";
  if (!recovery && ((!allowed && !login) || (allowed && login))) {
    const target = request.nextUrl.clone();
    target.pathname = allowed ? "/admin" : "/admin/login";
    target.search = "";
    for(const key of ["lead","alert"]){
      const value=request.nextUrl.searchParams.get(key);
      if(value && /^[a-f0-9-]{36}$/i.test(value)) target.searchParams.set(key,value);
    }
    const redirect = NextResponse.redirect(target);
    response.cookies.getAll().forEach(cookie => redirect.cookies.set(cookie));
    redirect.headers.set("Cache-Control", "private, no-store");
    redirect.headers.set("X-Robots-Tag", "noindex, nofollow");
    return redirect;
  }

  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}

export const config = { matcher: ["/admin/:path*"] };
