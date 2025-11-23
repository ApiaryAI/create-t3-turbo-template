import { createJiti } from "jiti";
import { withGluestackUI } from "@gluestack/ui-next-adapter";

const jiti = createJiti(import.meta.url);

// Import env files to validate at build time. Use jiti so we can load .ts files in here.
await jiti.import("./src/env");

/** @type {import("next").NextConfig} */
const config = {
  /** Enables hot reloading for local packages without a build step */
  transpilePackages: [
    "@hive-media/api",
    "@hive-media/auth",
    "@hive-media/db",
    "@hive-media/ui",
    "@hive-media/validators",
    "@expo/html-elements", // Required for Gluestack UI compatibility
    "nativewind", // Required for Gluestack UI v3 styling
    "react-native-css-interop", // Required for NativeWind CSS interop
    // Add Gluestack UI packages that need transpiling (JSX/TSX files)
    "@gluestack-ui/core", // Core package with JSX files that need transpiling
    "@gluestack-ui/utils", // Utils package may also need transpiling
    "@gluestack-ui/accordion",
    "@gluestack-ui/actionsheet",
    "@gluestack-ui/themed", // This is the main package that imports others
  ],

  /** We already do linting and typechecking as separate tasks in CI */
  typescript: { ignoreBuildErrors: true },
};

export default withGluestackUI(config);

