import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

function redirect(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";
  return NextResponse.redirect(url);
}

/**
 * The landing page is not public yet. On the live domain the front page sends
 * visitors straight to the sign-in page; preview URLs still show the landing page.
 * Set LANDING_PUBLIC=true in Vercel to open it up.
 */
function landingIsHidden(request: NextRequest) {
  if (process.env.LANDING_PUBLIC === "true") return false;
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").split(":")[0];
  return host === "vaultviews.com" || host.endsWith(".vaultviews.com");
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if ((pathname === "/" || pathname === "/no") && landingIsHidden(request)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = pathname === "/no" ? "?lang=no" : "";
    return NextResponse.redirect(url);
  }

  const { response, user, aal } = await updateSession(request);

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
  matcher: ["/", "/no", "/app/:path*", "/login", "/mfa"],
};
