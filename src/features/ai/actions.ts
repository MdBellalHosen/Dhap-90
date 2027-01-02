"use server";

import { requireUser } from "@/lib/auth/session";

import { type Probe, probeServices } from "./probe";

export async function testKeys(): Promise<Probe[]> {
  await requireUser();
  return probeServices();
}
