import { defineConfig } from "eslint/config";

import { baseConfig } from "@hive-media/eslint-config/base";
import { reactConfig } from "@hive-media/eslint-config/react";

export default defineConfig(
  {
    ignores: [".expo/**", "expo-plugins/**"],
  },
  baseConfig,
  reactConfig,
);
