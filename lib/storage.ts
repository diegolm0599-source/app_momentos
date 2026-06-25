export const MEMORY_PHOTOS_BUCKET = "memory-photos";

// Supabase's public Storage URL is a deterministic string — no API call
// needed, so this works identically in Server and Client Components.
export function getPublicPhotoUrl(path: string): string {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  return `${base}/storage/v1/object/public/${MEMORY_PHOTOS_BUCKET}/${path}`;
}
