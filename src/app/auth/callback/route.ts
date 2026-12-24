import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth-paths";

/** Email links (confirm sign-up, reset password) come back here with a one-time code. */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = safeNext(searchParams.get("next"), "/onboarding");
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
    // A code means the link itself was good, but it can only sign in the browser that asked for it.
    // A new learner's email is confirmed by now, so they can simply log in.
    return NextResponse.redirect(new URL(`/login?error=${next === "/reset-password" ? "browser" : "confirmed"}`, origin));
  }
  return NextResponse.redirect(new URL("/login?error=link", origin));
}
