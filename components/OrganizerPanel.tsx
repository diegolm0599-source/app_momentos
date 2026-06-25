"use client";

import { useActionState } from "react";
import { verifyOrganizerPin } from "@/app/actions/organizer";
import { uploadMemoryPhoto } from "@/app/actions/memories";
import type { Memory } from "@/lib/types";

function OrganizerPinGate() {
  const [state, formAction, pending] = useActionState(verifyOrganizerPin, {
    error: null,
  });

  return (
    <div className="flex flex-col items-center gap-4 px-8 py-20 text-center">
      <div className="text-[40px] leading-none">🔐</div>
      <h3 className="font-display text-xl text-text-primary">
        Acceso de organizador
      </h3>
      <p className="text-sm text-text-tertiary">
        Ingresa el PIN para revelar recuerdos y subir fotos.
      </p>
      <form action={formAction} className="flex w-full flex-col gap-3">
        <input
          type="text"
          name="pin"
          inputMode="numeric"
          placeholder="PIN"
          className="w-full rounded-input border-[1.5px] border-[#e5e1da] bg-white px-4 py-[15px] text-center text-base tracking-[2px] text-text-primary focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,169,110,0.14)] focus:outline-none"
        />
        {state.error && <p className="text-sm text-red-special">{state.error}</p>}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-btn bg-navy-deep py-[14px] text-sm font-semibold text-white transition-colors hover:bg-navy-hover disabled:opacity-60"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}

function OrganizerMemoryRow({
  memory,
  onRequestReveal,
}: {
  memory: Memory;
  onRequestReveal: (memoryId: string) => void;
}) {
  const [uploadState, uploadAction, uploadPending] = useActionState(
    uploadMemoryPhoto,
    { error: null },
  );

  const statusText = memory.revealed
    ? "Revelado ✅"
    : memory.is_special
      ? "Gran final 🌟"
      : memory.unlock_time
        ? `Programado a las ${memory.unlock_time}`
        : "Pendiente";

  return (
    <div className="mb-[10px] rounded-[14px] bg-bg-card px-4 py-[14px] shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-3">
        <span className="flex-shrink-0 text-[28px] leading-none">
          {memory.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-text-primary">
            {memory.title}
          </p>
          <p className="text-xs text-text-tertiary">{statusText}</p>
        </div>

        {memory.revealed ? (
          <button
            disabled
            className="flex-shrink-0 cursor-not-allowed rounded-organizer-btn border border-[rgba(34,197,94,0.2)] bg-green-revealed-bg px-3 py-2 text-[11px] font-semibold whitespace-nowrap text-green-live"
          >
            ✅ Revelado
          </button>
        ) : (
          <button
            onClick={() => onRequestReveal(memory.id)}
            className="flex-shrink-0 rounded-organizer-btn bg-navy-deep px-[15px] py-[9px] text-xs font-semibold whitespace-nowrap text-gold transition-colors hover:bg-navy-hover"
          >
            Revelar
          </button>
        )}
      </div>

      <form
        action={uploadAction}
        className="mt-3 flex items-center gap-2 border-t border-[#f0eee9] pt-3"
      >
        <input type="hidden" name="memoryId" value={memory.id} />
        <input
          type="file"
          name="photo"
          accept="image/*"
          className="min-w-0 flex-1 text-xs text-text-tertiary"
        />
        <button
          type="submit"
          disabled={uploadPending}
          className="flex-shrink-0 rounded-organizer-btn bg-bg-locked px-3 py-2 text-[11px] font-semibold whitespace-nowrap text-text-secondary transition hover:bg-[#e8e4df] disabled:opacity-60"
        >
          {memory.image_path ? "Cambiar foto" : "Subir foto"}
        </button>
      </form>
      {uploadState.error && (
        <p className="mt-[6px] text-[11px] text-red-special">
          {uploadState.error}
        </p>
      )}
    </div>
  );
}

interface OrganizerPanelProps {
  isOrganizer: boolean;
  memories: Memory[];
  onRequestReveal: (memoryId: string) => void;
}

export function OrganizerPanel({
  isOrganizer,
  memories,
  onRequestReveal,
}: OrganizerPanelProps) {
  if (!isOrganizer) {
    return <OrganizerPinGate />;
  }

  return (
    <div className="px-5 pt-6 pb-16">
      <div className="mb-[22px]">
        <h3 className="mb-1 font-display text-[22px] font-bold text-text-primary">
          Panel del organizador
        </h3>
        <p className="text-[13px] text-[#9b9590]">
          Controla cuándo se revela cada recuerdo
        </p>
      </div>
      {memories.map((memory) => (
        <OrganizerMemoryRow
          key={memory.id}
          memory={memory}
          onRequestReveal={onRequestReveal}
        />
      ))}
    </div>
  );
}
