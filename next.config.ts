import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The whole site is static, so build it to plain HTML in ./out and serve it
  // from Cloudflare's edge. No server needed.
  output: "export",
  // Cloudflare serves the files as-is; there is no image-resizing server in a
  // static export, so images are served at their original (already small) size.
  images: { unoptimized: true },
};

export default nextConfig;
