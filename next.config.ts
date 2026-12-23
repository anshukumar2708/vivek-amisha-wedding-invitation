import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Every photograph is served from /public, so no remote hosts are needed.
    formats: ["image/avif", "image/webp"],
    // 75 is the default for small frames; 90 keeps the full-screen banner and
    // the large showcase frames crisp. Any other `quality` is coerced to these.
    qualities: [75, 90],
  },
};

export default nextConfig;
