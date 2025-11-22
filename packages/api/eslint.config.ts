import { defineConfig } from "eslint/config";

import { baseConfig } from "@hive-media/eslint-config/base";

export default defineConfig(
  {
    ignores: ["dist/**"],
  },
  baseConfig,
);
