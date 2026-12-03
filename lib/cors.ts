import "server-only";

export function getConfiguredWebOrigins(): Set<string> {
  const configured = process.env.WEB_ALLOWED_ORIGINS?.split(",").map(value => value.trim()).filter(Boolean) ?? [];
  return new Set(configured.map(value => {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol) || url.origin !== value.replace(/\/$/, "")) {
      throw new Error("WEB_ALLOWED_ORIGINS must contain comma-separated origins without paths.");
    }
    return url.origin;
  }));
}

export function isAllowedRequestOrigin(origin: string, requestOrigin: string): boolean {
  return origin === requestOrigin || getConfiguredWebOrigins().has(origin);
}

export function corsHeaders(origin: string): Headers {
  const headers = new Headers();
  headers.set("Access-Control-Allow-Origin", origin);
  headers.set("Access-Control-Allow-Credentials", "true");
  headers.set("Access-Control-Allow-Methods", "GET, POST, PATCH, PUT, DELETE, OPTIONS");
  headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  headers.set("Access-Control-Max-Age", "600");
  headers.append("Vary", "Origin");
  return headers;
}
