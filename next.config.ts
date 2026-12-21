import type { NextConfig } from "next";

// Static export: `npm run build` writes a fully static site to /out.
// trailingSlash makes every route a folder with index.html, which Apache/LiteSpeed (Hostinger) serves directly.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true, // Static export has no image optimization server.
  },
};

export default nextConfig;
