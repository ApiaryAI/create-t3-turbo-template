import { createClient } from "@vercel/postgres";
import { drizzle } from "drizzle-orm/vercel-postgres";

import * as schema from "./schema";

// createClient() can handle both direct and pooled connection strings
const client = createClient({
  connectionString: process.env.POSTGRES_URL,
});

export const db = drizzle({
  client,
  schema,
  casing: "snake_case",
});
