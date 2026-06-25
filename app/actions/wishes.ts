"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";

export async function submitWish(
  _prevState: { error: string | null },
  formData: FormData,
): Promise<{ error: string | null }> {
  const name = String(formData.get("name") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const emoji = String(formData.get("emoji") ?? "🎈");

  if (!name || !message) {
    return { error: "Cuéntanos tu nombre y tu deseo" };
  }

  const admin = createAdminClient();
  const { error } = await admin
    .from("wishes")
    .insert({ name, message, emoji });

  if (error) return { error: "No se pudo guardar el deseo" };

  revalidatePath("/album");
  redirect("/album?tab=deseos");
}
