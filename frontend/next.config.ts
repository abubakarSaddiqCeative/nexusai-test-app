import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/login", destination: "/signin", permanent: true },
      { source: "/register", destination: "/signup", permanent: true },
      { source: "/sign-in", destination: "/signin", permanent: true },
      { source: "/sign-up", destination: "/signup", permanent: true },
    ]
  },
};

export default nextConfig;
