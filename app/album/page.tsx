import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isOrganizerSession } from "@/lib/organizer-session";
import { AlbumView, type AlbumTab } from "@/app/album/AlbumView";
import type { Memory, Wish } from "@/lib/types";

export default async function AlbumPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const supabase = await createServerSupabaseClient();
  const { tab } = await searchParams;

  const [{ data: memories }, { data: wishes }, organizer] = await Promise.all(
    [
      supabase
        .from("memories")
        .select("*")
        .order("position", { ascending: true }),
      supabase
        .from("wishes")
        .select("*")
        .order("created_at", { ascending: false }),
      isOrganizerSession(),
    ],
  );

  const initialTab: AlbumTab =
    tab === "deseos" || tab === "organizador" ? tab : "album";

  return (
    <AlbumView
      initialMemories={(memories ?? []) as Memory[]}
      initialWishes={(wishes ?? []) as Wish[]}
      initialTab={initialTab}
      isOrganizer={organizer}
    />
  );
}
