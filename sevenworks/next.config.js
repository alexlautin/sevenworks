/** @type {import('next').NextConfig} */
const nextConfig = {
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
