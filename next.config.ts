import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/swingodon-clinician-dashboard",
        destination: "/projects/internal-healthcare-operations-platform",
        permanent: true,
      },
      {
        source: "/projects/serverless-infrastructure-iac",
        destination: "/projects/serverless-healthcare-integration-platform",
        permanent: true,
      },
      {
        source: "/projects/professional-healthcare-platform-work",
        destination: "/projects/internal-healthcare-operations-platform",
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
