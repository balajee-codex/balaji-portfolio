import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Type errors must fail the build; do not re-add ignoreBuildErrors.
  poweredByHeader: false,
};

export default nextConfig;
