import { describe, expect, it } from "vitest";
import { securityHeaders, type Header } from "../lib/security-headers";

const value = (headers: Header[], key: string) =>
  headers.find((h) => h.key === key)?.value;

describe("securityHeaders", () => {
  it("keeps the origin isolation that WebMCP requires, in every mode", () => {
    expect(value(securityHeaders(true), "Origin-Agent-Cluster")).toBe("?1");
    expect(value(securityHeaders(false), "Origin-Agent-Cluster")).toBe("?1");
  });

  it("blocks framing, MIME sniffing and powerful browser features", () => {
    const headers = securityHeaders(true);
    expect(value(headers, "X-Frame-Options")).toBe("DENY");
    expect(value(headers, "X-Content-Type-Options")).toBe("nosniff");
    expect(value(headers, "Referrer-Policy")).toBe(
      "strict-origin-when-cross-origin"
    );
    expect(value(headers, "Permissions-Policy")).toContain("camera=()");
    expect(value(headers, "Cross-Origin-Opener-Policy")).toBe("same-origin");
  });

  it("sends a CSP in production that keeps every fetch on this origin", () => {
    const csp = value(securityHeaders(true), "Content-Security-Policy");
    expect(csp).toBeDefined();
    const directives = csp!.split("; ");
    expect(directives).toContain("default-src 'self'");
    expect(directives).toContain("connect-src 'self'");
    expect(directives).toContain("frame-ancestors 'none'");
    expect(directives).toContain("object-src 'none'");
    expect(directives).toContain("base-uri 'self'");
    expect(directives).toContain("form-action 'self'");
  });

  it("omits the CSP in development so hot reload can use eval", () => {
    expect(
      value(securityHeaders(false), "Content-Security-Policy")
    ).toBeUndefined();
  });
});
