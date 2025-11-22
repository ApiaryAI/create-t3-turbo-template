import "server-only";

import { cache } from "react";
import { headers } from "next/headers";
import { nextCookies } from "better-auth/next-js";

import { initAuth } from "@hive-media/auth";

import { env } from "~/env";

const baseUrl =
  env.VERCEL_ENV === "production"
    ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
    : env.VERCEL_ENV === "preview"
      ? `https://${env.VERCEL_URL}`
      : "http://localhost:3000";

export const auth = initAuth({
  baseUrl,
  productionUrl: `https://${env.VERCEL_PROJECT_PRODUCTION_URL ?? "turbo.t3.gg"}`,
  secret: env.AUTH_SECRET,
  // Discord is optional - only pass if credentials exist and are not empty
  ...(env.AUTH_DISCORD_ID &&
  env.AUTH_DISCORD_SECRET &&
  env.AUTH_DISCORD_ID !== "" &&
  env.AUTH_DISCORD_SECRET !== ""
    ? {
        discordClientId: env.AUTH_DISCORD_ID,
        discordClientSecret: env.AUTH_DISCORD_SECRET,
      }
    : {}),
  extraPlugins: [nextCookies()],
});

export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);
