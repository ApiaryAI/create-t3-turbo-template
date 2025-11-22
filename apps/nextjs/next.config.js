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
  ],

  /** We already do linting and typechecking as separate tasks in CI */
  typescript: { ignoreBuildErrors: true },
};

export default withGluestackUI(config);
