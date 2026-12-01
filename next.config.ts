import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      // Vercel Blob public URLs (Media collection uploads)
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
  serverExternalPackages: [
    'pg',
    'pg-cloudflare',
    'drizzle-kit',
    'drizzle-kit-e722632bd56cd1a1',
    'drizzle-kit-e722632bd56cd1a1/api'
  ],
};

export default withPayload(nextConfig);
