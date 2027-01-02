import { parseEnv } from "node:util";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { verifyPassword } from "@/lib/auth/password";
import { settingLines, setUpProblem } from "@/lib/auth/set-up";
import { authEnv, missingSettings } from "@/lib/env";

const NAMES = ["ADMIN_EMAIL", "ADMIN_PASSWORD_HASH", "SESSION_SECRET", "DATABASE_URL"];

beforeEach(() => NAMES.forEach((name) => vi.stubEnv(name, "")));
afterEach(() => vi.unstubAllEnvs());

describe("setting up the live app", () => {
  it("names what is missing", () => {
    expect(missingSettings()).toEqual(NAMES);
  });

  it("makes lines that the app accepts, without the password in them", async () => {
    const password = "a long # test = pass$word";
    const lines = await settingLines("me@example.com", password);
    expect(lines).not.toContain(password);

    for (const [name, value] of Object.entries(parseEnv(lines))) vi.stubEnv(name, value);
    expect(missingSettings()).toEqual(["DATABASE_URL"]);

    vi.stubEnv("DATABASE_URL", "postgres://localhost/test");
    expect(missingSettings()).toEqual([]);
    expect(authEnv().email).toBe("me@example.com");
    expect(await verifyPassword(password, authEnv().passwordHash)).toBe(true);
    expect(await verifyPassword("something else", authEnv().passwordHash)).toBe(false);
  });

  it("makes a new secret every time", async () => {
    const [a, b] = await Promise.all([settingLines("me@example.com", "x".repeat(10)), settingLines("me@example.com", "x".repeat(10))]);
    expect(parseEnv(a).SESSION_SECRET).not.toBe(parseEnv(b).SESSION_SECRET);
  });

  it("stops what would not work", () => {
    const fine = { email: "me@example.com", password: "long enough", again: "long enough" };
    expect(setUpProblem(fine)).toBeNull();
    expect(setUpProblem({ ...fine, email: "me" })?.en).toContain("email");
    expect(setUpProblem({ ...fine, email: "me@example.com\nDATABASE_URL=x" })?.en).toContain("email");
    expect(setUpProblem({ ...fine, email: "a#b@example.com" })?.en).toContain("email");
    expect(setUpProblem({ ...fine, password: "short", again: "short" })?.en).toContain("10");
    expect(setUpProblem({ ...fine, again: "Long enough" })?.en).toContain("same");
  });
});
