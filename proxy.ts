import { NextResponse, type NextRequest } from "next/server";
import { corsHeaders, isAllowedRequestOrigin } from "@/lib/cors";

export function proxy(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/api/")) return NextResponse.next();

  const origin = request.headers.get("origin");
  if (!origin) return NextResponse.next();
  if (!isAllowedRequestOrigin(origin, request.nextUrl.origin)) {
    return Response.json({ error: "Origin is not allowed." }, { status: 403 });
  }

  const headers = corsHeaders(origin);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const response = NextResponse.next();
  headers.forEach((value, key) => response.headers.set(key, value));
  return response;
}

export const config = {
  matcher: ["/api/:path*"],
};
