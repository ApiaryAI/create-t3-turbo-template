import { defineConfig } from "eslint/config";

import { baseConfig, restrictEnvAccess } from "@hive-media/eslint-config/base";
import { nextjsConfig } from "@hive-media/eslint-config/nextjs";
import { reactConfig } from "@hive-media/eslint-config/react";

export default defineConfig(
  {
    ignores: [".next/**"],
  },
  baseConfig,
  reactConfig,
  nextjsConfig,
  restrictEnvAccess,
);
