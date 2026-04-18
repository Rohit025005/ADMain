import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: "E:\\accurate_devices_website final\\main\\accurate-devices",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://www.accuratedevices.co.in",
    NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID || "",
  },
};

export default nextConfig;
