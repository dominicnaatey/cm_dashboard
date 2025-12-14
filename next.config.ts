import type { NextConfig } from "next";
import { join } from "path";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.resolve.alias["@premieroctet/next-admin/schema"] = join(
      process.cwd(),
      "prisma/json-schema/json-schema.json"
    );
    return config;
  },
};

export default nextConfig;
