export interface Header {
  key: string;
  value: string;
}

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  // Next.js inlines its bootstrap scripts. Nonces would force every page
  // to render per request, so inline scripts stay allowed.
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

// The CSP is sent only in production builds: `next dev` needs eval for
// hot reload. Origin-Agent-Cluster is always sent: WebMCP requires an
// origin-isolated document.
export function securityHeaders(production: boolean): Header[] {
  const headers: Header[] = [
    { key: "Origin-Agent-Cluster", value: "?1" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
    },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
  if (production) {
    headers.push({
      key: "Content-Security-Policy",
      value: CONTENT_SECURITY_POLICY,
    });
  }
  return headers;
}
