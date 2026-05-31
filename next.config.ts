import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF ưu tiên, fallback WebP — giảm dung lượng tối đa khi serve
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
