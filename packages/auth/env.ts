import { createEnv } from "@t3-oss/env-core";
import { z } from "zod/v4";

export function authEnv() {
  return createEnv({
    server: {
      // Discord is now optional - allow empty strings or valid strings
      AUTH_DISCORD_ID: z.union([z.string().min(1), z.literal("")]).optional(),
      AUTH_DISCORD_SECRET: z
        .union([z.string().min(1), z.literal("")])
        .optional(),
      AUTH_SECRET:
        process.env.NODE_ENV === "production"
          ? z.string().min(1)
          : z.string().min(1).optional(),
      NODE_ENV: z.enum(["development", "production"]).optional(),
    },
    runtimeEnv: process.env,
    skipValidation:
      !!process.env.CI || process.env.npm_lifecycle_event === "lint",
  });
}
