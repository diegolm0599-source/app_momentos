import { getPublicPhotoUrl } from "@/lib/storage";
import type { Memory } from "@/lib/types";

function RevealedBanner({ memory }: { memory: Memory }) {
  if (memory.image_path) {
    return (
      <div
        className="relative flex min-h-[126px] items-end justify-center overflow-hidden p-3"
        style={{ background: memory.bg_color }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getPublicPhotoUrl(memory.image_path)}
          alt={memory.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="relative z-10 inline-flex items-center gap-1 rounded-pill border border-[rgba(21,128,61,0.16)] bg-[rgba(240,253,244,0.92)] px-[13px] py-1 text-[11px] font-semibold text-green-revealed-text">
          ✅ Revelado
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex min-h-[126px] flex-col items-center justify-center gap-[9px] p-[30px]"
      style={{ background: memory.bg_color }}
    >
      <span className="text-[66px] leading-none">{memory.emoji}</span>
      <span className="inline-flex items-center gap-1 rounded-pill border border-[rgba(21,128,61,0.16)] bg-[rgba(21,128,61,0.09)] px-[13px] py-1 text-[11px] font-semibold text-green-revealed-text">
        ✅ Revelado
      </span>
    </div>
  );
}

function RevealedCard({ memory }: { memory: Memory }) {
  return (
    <div className="mb-4 overflow-hidden rounded-card-lg bg-bg-card shadow-card-revealed">
      <RevealedBanner memory={memory} />
      <div className="px-5 pt-[18px] pb-[22px]">
        <h3 className="mb-[9px] font-display text-[22px] leading-[1.2] font-bold text-text-primary">
          {memory.title}
        </h3>
        <p className="mb-3 text-sm leading-[1.58] text-text-secondary">
          {memory.description}
        </p>
        {memory.author && (
          <span className="text-xs font-medium text-text-muted">
            Por {memory.author}
          </span>
        )}
      </div>
    </div>
  );
}

function LockedRegularCard({ memory }: { memory: Memory }) {
  return (
    <div className="mb-4 overflow-hidden rounded-card-lg bg-bg-locked">
      <div className="flex flex-col items-center gap-3 px-5 pt-[34px] pb-[26px] text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(0,0,0,0.07)] text-[26px]">
          🔒
        </div>
        <h3 className="font-display text-[19px] leading-[1.25] font-semibold text-[#4a4643]">
          {memory.title}
        </h3>
        <div className="inline-flex items-center gap-[6px] rounded-pill bg-[rgba(0,0,0,0.05)] px-[17px] py-[7px]">
          <span className="text-[13px]">⏰</span>
          <span className="text-[13px] font-medium text-text-secondary">
            {memory.unlock_time
              ? `Se revela a las ${memory.unlock_time}`
              : "Aún sin revelar"}
          </span>
        </div>
      </div>
    </div>
  );
}

function LockedSpecialCard({ memory }: { memory: Memory }) {
  return (
    <div className="mb-4 overflow-hidden rounded-card-lg border border-[rgba(244,63,94,0.1)] bg-[linear-gradient(135deg,#fff5f6_0%,#fff0f1_100%)]">
      <div className="flex flex-col items-center gap-3 px-5 pt-[38px] pb-[30px] text-center">
        <span className="text-[58px] leading-none">📸</span>
        <span className="inline-flex items-center rounded-pill border border-[rgba(225,29,72,0.13)] bg-[rgba(225,29,72,0.07)] px-[17px] py-[5px] text-[11px] font-bold tracking-[1.2px] text-red-special uppercase">
          🌟 Final Especial
        </span>
        <h3 className="font-display text-xl font-semibold text-[#4a3040]">
          {memory.title}
        </h3>
        <p className="text-[13px] text-[#9b7d7d]">El gran final del día</p>
      </div>
    </div>
  );
}

export function MemoryCard({ memory }: { memory: Memory }) {
  if (memory.revealed) return <RevealedCard memory={memory} />;
  if (memory.is_special) return <LockedSpecialCard memory={memory} />;
  return <LockedRegularCard memory={memory} />;
}
