import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

function redirect(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";
  return NextResponse.redirect(url);
}

export async function proxy(request: NextRequest) {
  const { response, user, aal } = await updateSession(request);
  const { pathname } = request.nextUrl;

  // The analytical engine and the two-step page are for signed-in users only.
  if (!user && (pathname.startsWith("/app") || pathname === "/mfa")) {
    return redirect(request, "/login");
  }

  // The analytical engine also requires two-step verification in this session.
  if (user && pathname.startsWith("/app") && aal !== "aal2") {
    return redirect(request, "/mfa");
  }

  // Already verified: no need for the two-step page.
  if (user && pathname === "/mfa" && aal === "aal2") {
    return redirect(request, "/app");
  }

  // Signed-in users do not need the login page.
  if (user && pathname === "/login") {
    return redirect(request, "/app");
  }

  return response;
}

export const config = {
  matcher: ["/app/:path*", "/login", "/mfa"],
};
