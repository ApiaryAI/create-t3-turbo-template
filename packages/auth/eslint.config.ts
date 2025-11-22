import { defineConfig } from "eslint/config";

import { baseConfig, restrictEnvAccess } from "@hive-media/eslint-config/base";

export default defineConfig(
  {
    ignores: ["script/**"],
  },
  baseConfig,
  restrictEnvAccess,
);
