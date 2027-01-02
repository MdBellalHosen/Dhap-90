import { isPasswordHash } from "@/lib/auth/password";

/** A setting is missing or wrong. The message names the setting, never its value. */
export class ConfigError extends Error {
  constructor(readonly names: string[]) {
    super(`Check these settings: ${names.join(", ")}`);
  }
}

export function sessionSecret(): string | null {
  const secret = process.env.SESSION_SECRET?.trim() ?? "";
  return secret.length >= 32 ? secret : null;
}

export function authEnv() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
  const passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim() ?? "";
  const secret = sessionSecret();

  const wrong: string[] = [];
  if (!email.includes("@")) wrong.push("ADMIN_EMAIL");
  if (!isPasswordHash(passwordHash)) wrong.push("ADMIN_PASSWORD_HASH");
  if (!secret) wrong.push("SESSION_SECRET");
  if (!process.env.DATABASE_URL?.trim()) wrong.push("DATABASE_URL");
  if (wrong.length > 0 || !secret) throw new ConfigError(wrong);

  return { email, passwordHash, secret };
}

/** The settings that still have to be made before anybody can sign in. */
export function missingSettings(): string[] {
  try {
    authEnv();
    return [];
  } catch (error) {
    if (error instanceof ConfigError) return error.names;
    throw error;
  }
}
