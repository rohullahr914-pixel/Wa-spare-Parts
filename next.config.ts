import type { NextConfig } from "next";

function apiImageRemotePatterns() {
  const apiUrls = [
    process.env.NEXT_PUBLIC_API_URL,
    "http://127.0.0.1:8000/api",
    "http://localhost:8000/api",
    "http://192.168.0.106:8000/api",
  ];

  const patterns = new Map<string, { protocol: "http" | "https"; hostname: string; port: string; pathname: string }>();

  for (const value of apiUrls) {
    if (!value) continue;

    try {
      const url = new URL(value);
      if (url.protocol !== "http:" && url.protocol !== "https:") continue;

      const key = `${url.protocol}//${url.hostname}:${url.port}`;
      patterns.set(key, {
        protocol: url.protocol.replace(":", "") as "http" | "https",
        hostname: url.hostname,
        port: url.port,
        pathname: "/storage/**",
      });
    } catch {
      // Invalid local API values should not break the frontend build.
    }
  }

  return Array.from(patterns.values());
}

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.106"],
  images: {
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      ...apiImageRemotePatterns(),
    ],
  },
};

export default nextConfig;
