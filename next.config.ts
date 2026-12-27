import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const common: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

const server: NextConfig = {
  ...common,
  // Form endpoints are named route.api.ts, so the static build below leaves them out.
  pageExtensions: ["tsx", "ts", "api.ts"],
  images: { formats: ["image/webp"], qualities: [75, 85] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

/** Plain files for GitHub Pages: no server, so no endpoints, headers or image resizing. */
const staticSite: NextConfig = {
  ...common,
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
  pageExtensions: ["tsx", "ts"],
  // scripts/static-images.mjs writes a copy of each picture at every one of these widths.
  images: { loader: "custom", loaderFile: "./src/lib/static-image.ts", deviceSizes: [640, 960, 1440, 2048, 2560], imageSizes: [384] },
};

export default process.env.NEXT_PUBLIC_STATIC_SITE ? staticSite : server;
