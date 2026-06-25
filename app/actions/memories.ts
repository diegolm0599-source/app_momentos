"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { isOrganizerSession } from "@/lib/organizer-session";
import { MEMORY_PHOTOS_BUCKET } from "@/lib/storage";

export async function revealMemory(
  memoryId: string,
): Promise<{ error: string | null }> {
  if (!(await isOrganizerSession())) {
    return { error: "No autorizado" };
  }

  const admin = createAdminClient();
  const { error } = await admin
    .from("memories")
    .update({ revealed: true, revealed_at: new Date().toISOString() })
    .eq("id", memoryId);

  if (error) return { error: "No se pudo revelar el recuerdo" };

  revalidatePath("/album");
  return { error: null };
}

export async function uploadMemoryPhoto(
  _prevState: { error: string | null },
  formData: FormData,
): Promise<{ error: string | null }> {
  if (!(await isOrganizerSession())) {
    return { error: "No autorizado" };
  }

  const memoryId = String(formData.get("memoryId") ?? "");
  const file = formData.get("photo") as File | null;
  if (!memoryId || !file || file.size === 0) {
    return { error: "Selecciona una foto" };
  }

  const admin = createAdminClient();
  const ext = file.name.split(".").pop() || "jpg";
  const path = `memory-${memoryId}.${ext}`;

  const { error: uploadError } = await admin.storage
    .from(MEMORY_PHOTOS_BUCKET)
    .upload(path, file, { upsert: true, contentType: file.type });
  if (uploadError) return { error: "No se pudo subir la foto" };

  const { error: dbError } = await admin
    .from("memories")
    .update({ image_path: path })
    .eq("id", memoryId);
  if (dbError) return { error: "No se pudo guardar la foto" };

  revalidatePath("/album");
  return { error: null };
}
