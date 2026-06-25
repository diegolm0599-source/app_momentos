"use client";

import { useState } from "react";
import { revealMemory } from "@/app/actions/memories";
import type { Memory } from "@/lib/types";

interface RevealOverlayProps {
  memory: Memory;
  onBack: () => void;
  onConfirmed: () => void;
}

export function RevealOverlay({
  memory,
  onBack,
  onConfirmed,
}: RevealOverlayProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleConfirm() {
    setPending(true);
    setError(null);
    const result = await revealMemory(memory.id);
    setPending(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    onConfirmed();
  }

  return (
    <div className="flex min-h-[72vh] animate-fade-slide-up-fast flex-col items-center justify-center gap-7 bg-navy-deep px-6 pt-7 pb-[72px] text-center">
      <button
        onClick={onBack}
        className="self-start rounded-[8px] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.07)] px-3 py-[7px] text-xs text-[rgba(255,255,255,0.52)] transition hover:bg-[rgba(255,255,255,0.11)]"
      >
        ← Volver
      </button>

      <div
        className="animate-bounce-mem text-[92px] leading-none"
        style={{ filter: "drop-shadow(0 12px 32px rgba(201,169,110,0.28))" }}
      >
        {memory.emoji}
      </div>

      <div className="flex max-w-[300px] flex-col gap-3">
        <p className="text-[11px] font-semibold tracking-[2.5px] text-gold uppercase">
          ¡Nuevo recuerdo revelado!
        </p>
        <h3 className="font-display text-[30px] leading-[1.1] font-bold text-white">
          {memory.title}
        </h3>
        <p className="text-[15px] leading-[1.6] text-[rgba(255,255,255,0.48)]">
          {memory.description}
        </p>
      </div>

      {error && <p className="text-sm text-red-special">{error}</p>}

      <button
        onClick={handleConfirm}
        disabled={pending}
        className="w-full rounded-btn bg-gold py-[18px] text-base font-bold tracking-[0.1px] text-navy-deep shadow-btn-reveal transition-colors hover:bg-gold-hover active:scale-[0.98] disabled:opacity-60"
      >
        Ver el recuerdo ✨
      </button>
    </div>
  );
}
