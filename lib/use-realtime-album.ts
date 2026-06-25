"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Memory, Wish } from "@/lib/types";

export function useRealtimeAlbum(
  initialMemories: Memory[],
  initialWishes: Wish[],
) {
  const [memories, setMemories] = useState<Memory[]>(initialMemories);
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);

  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel("album-realtime")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "memories" },
        (payload) => {
          const updated = payload.new as Memory;
          setMemories((current) =>
            current.map((m) => (m.id === updated.id ? updated : m)),
          );
        },
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "wishes" },
        (payload) => {
          const inserted = payload.new as Wish;
          setWishes((current) => [inserted, ...current]);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return { memories, wishes };
}
