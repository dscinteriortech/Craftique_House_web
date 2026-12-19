import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The whole site is static, so build it to plain HTML in ./out and serve it
  // from Cloudflare's edge. No server needed.
  output: "export",
  images: {
    // Static export has no image server, so photos are pre-converted to WebP
    // (scripts/optimize-images.mjs) and picked by this loader.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 776, 1200, 1920],
    imageSizes: [240, 360],
  },
};

export default nextConfig;
