import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Whitelist known culinary photography hosts; edit this list to allow more domains.
    // Admin-entered arbitrary dish URLs use `unoptimized` on the image element.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.squarespace-cdn.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
    ],
  },
};

export default nextConfig;
