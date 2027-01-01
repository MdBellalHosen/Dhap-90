import { existsSync } from "node:fs";

// Next.js reads .env.local by itself; plain scripts have to ask for it.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
