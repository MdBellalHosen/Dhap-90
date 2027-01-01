import { describe, expect, it } from "vitest";

import { hashPassword, isPasswordHash, verifyPassword } from "@/lib/auth/password";
import { lockedUntil } from "@/lib/auth/throttle";
import { createToken, readToken, SESSION_DAYS } from "@/lib/auth/token";

describe("password", () => {
  it("accepts the right password and refuses others", async () => {
    const hash = await hashPassword("আমার password 1");
    expect(isPasswordHash(hash)).toBe(true);
    expect(hash).not.toContain("$");
    expect(await verifyPassword("আমার password 1", hash)).toBe(true);
    expect(await verifyPassword("আমার password 2", hash)).toBe(false);
    expect(await verifyPassword("", hash)).toBe(false);
  });

  it("gives a different hash each time", async () => {
    expect(await hashPassword("same")).not.toBe(await hashPassword("same"));
  });

  it("refuses a hash it cannot read", async () => {
    for (const bad of ["", "plain-password", "scrypt:1:1:1::", "scrypt:32768:8:1:short:short"]) {
      expect(await verifyPassword("plain-password", bad)).toBe(false);
    }
  });
});

describe("session token", () => {
  const secret = "s".repeat(32);

  it("gives back the user id", () => {
    expect(readToken(createToken(7, secret), secret)).toBe(7);
  });

  it("refuses a changed, foreign or broken token", () => {
    const token = createToken(7, secret);
    const [body, mac] = token.split(".") as [string, string];
    const other = Buffer.from(JSON.stringify({ uid: 1, exp: Date.now() * 2 })).toString("base64url");
    for (const bad of [undefined, "", "a.b", body, `${other}.${mac}`, `${token}.x`, createToken(7, "x".repeat(32))]) {
      expect(readToken(bad, secret)).toBeNull();
    }
  });

  it("expires", () => {
    const start = Date.UTC(2027, 0, 1);
    const token = createToken(7, secret, start);
    const day = 86_400_000;
    expect(readToken(token, secret, start + (SESSION_DAYS - 1) * day)).toBe(7);
    expect(readToken(token, secret, start + SESSION_DAYS * day)).toBeNull();
  });
});

describe("sign-in lock", () => {
  const at = (minute: number) => new Date(Date.UTC(2027, 0, 1, 10, minute));
  const newestFirst = (...minutes: number[]) => minutes.map(at).reverse();

  it("allows four failures", () => {
    expect(lockedUntil(newestFirst(0, 1, 2, 3), at(4))).toBeNull();
  });

  it("locks for 15 minutes after the fifth", () => {
    const failures = newestFirst(0, 1, 2, 3, 4);
    expect(lockedUntil(failures, at(5))).toEqual(at(19));
    expect(lockedUntil(failures, at(18))).toEqual(at(19));
    expect(lockedUntil(failures, at(19))).toBeNull();
  });

  it("ignores failures spread over a longer time", () => {
    expect(lockedUntil(newestFirst(0, 5, 10, 15, 20), at(21))).toBeNull();
  });
});
