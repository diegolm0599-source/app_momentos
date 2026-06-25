import type { Wish } from "@/lib/types";

export function WishCard({ wish }: { wish: Wish }) {
  return (
    <div className="mb-3 rounded-card-md bg-bg-card px-5 pt-5 pb-[22px] shadow-card-wish">
      <div className="mb-3 flex items-center gap-3">
        <span className="text-[30px] leading-none">{wish.emoji}</span>
        <span className="text-[15px] font-semibold text-text-primary">
          {wish.name}
        </span>
      </div>
      <p className="text-sm leading-[1.65] text-text-secondary italic">
        &ldquo;{wish.message}&rdquo;
      </p>
    </div>
  );
}
