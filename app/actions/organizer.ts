"use server";

import { timingSafeEqual } from "node:crypto";
import { createOrganizerSession } from "@/lib/organizer-session";

function pinMatches(submitted: string): boolean {
  const expected = process.env.ORGANIZER_PIN!;
  if (submitted.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(submitted), Buffer.from(expected));
}

export async function verifyOrganizerPin(
  _prevState: { error: string | null },
  formData: FormData,
): Promise<{ error: string | null }> {
  const pin = String(formData.get("pin") ?? "").trim();
  if (!pin || !pinMatches(pin)) {
    return { error: "PIN incorrecto" };
  }
  await createOrganizerSession();
  return { error: null };
}
