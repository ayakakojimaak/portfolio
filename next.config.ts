import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    // Bootstrap 5.3 still relies on @import / global built-ins internally;
    // silence only those until Bootstrap ships a module-system build.
    quietDeps: true,
    silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
  },
};

export default nextConfig;
