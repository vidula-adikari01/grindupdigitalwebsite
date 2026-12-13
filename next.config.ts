import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Send the old Vercel address to the real domain. Preview deployments keep their own URLs.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "grindupdigital.vercel.app" }],
        destination: "https://www.grindupdigital.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        hostname: "drive.google.com",
      },
    ],
  },
};

export default nextConfig;
