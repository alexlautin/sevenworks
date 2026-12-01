// Baseline security headers for every response
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  // same-origin-allow-popups keeps Firebase's Google/GitHub sign-in popups working
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Keep file tracing scoped to this app folder.
  outputFileTracingRoot: __dirname,
  turbopack: {
    resolveAlias: {
      // pdf.js lists the native `canvas` package as an optional Node dependency.
      // It is never used in the browser, and pnpm does not build it.
      canvas: "./src/lib/empty-module.ts",
    },
  },
};

module.exports = nextConfig;
