import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/swingodon-clinician-dashboard",
        destination: "/projects/professional-healthcare-platform-work",
        permanent: true,
      },
      {
        source: "/projects/serverless-infrastructure-iac",
        destination: "/projects/professional-healthcare-platform-work",
        permanent: true,
      },
      {
        source: "/projects/recipe-app",
        destination: "/projects/recipepilot-ai",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
