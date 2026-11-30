import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/food", destination: "/Food" },
      { source: "/blog", destination: "/Blog" },
      { source: "/contact", destination: "/Contact" },
    ];
  },
  async redirects() {
    return [
      {
        source: "/admin-dashboard",
        destination: "/admin",
        permanent: false,
      },
      {
        source: "/admin-dashboard/:path*",
        destination: "/admin/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
