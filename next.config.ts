import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Bypass the Vercel / Next.js image optimiser. Every image in /public/art is
  // already exported as WebP at 640, 1280 and 2000px and served through srcset.
  images: { unoptimized: true },
};

export default nextConfig;
