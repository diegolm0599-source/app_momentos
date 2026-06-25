"use client";

import { useState } from "react";
import Link from "next/link";
import { useRealtimeAlbum } from "@/lib/use-realtime-album";
import { AlbumHeader } from "@/components/AlbumHeader";
import { MemoryCard } from "@/components/MemoryCard";
import { WishCard } from "@/components/WishCard";
import { OrganizerPanel } from "@/components/OrganizerPanel";
import { RevealOverlay } from "@/components/RevealOverlay";
import type { Memory, Wish } from "@/lib/types";

export type AlbumTab = "album" | "deseos" | "organizador";

interface AlbumViewProps {
  initialMemories: Memory[];
  initialWishes: Wish[];
  initialTab: AlbumTab;
  isOrganizer: boolean;
}

export function AlbumView({
  initialMemories,
  initialWishes,
  initialTab,
  isOrganizer,
}: AlbumViewProps) {
  const { memories, wishes } = useRealtimeAlbum(initialMemories, initialWishes);
  const [albumTab, setAlbumTab] = useState<AlbumTab>(initialTab);
  const [revealMemoryId, setRevealMemoryId] = useState<string | null>(null);

  const revealedCount = memories.filter((m) => m.revealed).length;
  const revealMemoryData =
    memories.find((m) => m.id === revealMemoryId) ?? null;

  return (
    <div className="min-h-screen w-full max-w-[380px] bg-bg-app font-sans">
      <AlbumHeader
        revealedCount={revealedCount}
        totalCount={memories.length}
        activeTab={albumTab}
        onTabChange={setAlbumTab}
      />

      {revealMemoryData ? (
        <RevealOverlay
          memory={revealMemoryData}
          onBack={() => setRevealMemoryId(null)}
          onConfirmed={() => {
            setRevealMemoryId(null);
            setAlbumTab("album");
          }}
        />
      ) : (
        <>
          {albumTab === "album" && (
            <div className="px-5 pt-5 pb-16">
              {memories.map((memory) => (
                <MemoryCard key={memory.id} memory={memory} />
              ))}
            </div>
          )}

          {albumTab === "deseos" &&
            (wishes.length === 0 ? (
              <div className="flex flex-col items-center gap-4 px-8 py-[76px] text-center">
                <div className="text-[58px] leading-none">💌</div>
                <h3 className="font-display text-[23px] text-[#4a4643]">
                  Aún no hay deseos
                </h3>
                <p className="max-w-[255px] text-sm leading-[1.6] text-[#9b9590]">
                  ¡Sé el primero en dejar un deseo especial para Sebastián!
                </p>
                <Link
                  href="/deseo"
                  className="mt-[6px] rounded-input bg-navy-deep px-[30px] py-[14px] text-[15px] font-semibold text-white transition-colors hover:bg-navy-hover"
                >
                  Dejar mi deseo
                </Link>
              </div>
            ) : (
              <div className="px-5 pt-5 pb-16">
                {wishes.map((wish) => (
                  <WishCard key={wish.id} wish={wish} />
                ))}
              </div>
            ))}

          {albumTab === "organizador" && (
            <OrganizerPanel
              isOrganizer={isOrganizer}
              memories={memories}
              onRequestReveal={setRevealMemoryId}
            />
          )}
        </>
      )}
    </div>
  );
}
