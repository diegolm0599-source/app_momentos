"use client";

import { useActionState, useState } from "react";
import { submitWish } from "@/app/actions/wishes";

const EMOJIS = ["🎈", "⭐", "🌟", "🎂", "💛", "🦋", "🌈", "🍀"];

export function WishForm() {
  const [selectedEmoji, setSelectedEmoji] = useState(EMOJIS[0]);
  const [state, formAction, pending] = useActionState(submitWish, {
    error: null,
  });

  return (
    <form
      action={formAction}
      className="flex-1 overflow-y-auto px-5 pt-7 pb-[52px]"
    >
      <input type="hidden" name="emoji" value={selectedEmoji} />

      <div className="mb-[22px]">
        <label className="mb-[9px] block text-[11px] font-semibold tracking-[1.1px] text-[#4a4643] uppercase">
          Tu nombre
        </label>
        <input
          type="text"
          name="name"
          placeholder="¿Cómo te llamas?"
          className="w-full rounded-input border-[1.5px] border-[#e5e1da] bg-white px-4 py-[15px] text-[15px] text-text-primary transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,169,110,0.14)] focus:outline-none"
        />
      </div>

      <div className="mb-7">
        <label className="mb-[9px] block text-[11px] font-semibold tracking-[1.1px] text-[#4a4643] uppercase">
          Tu deseo para Sebastián
        </label>
        <textarea
          name="message"
          rows={5}
          placeholder="Escríbele algo especial en su primer cumpleaños..."
          className="w-full resize-none rounded-input border-[1.5px] border-[#e5e1da] bg-white px-4 py-[15px] text-[15px] leading-[1.55] text-text-primary transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,169,110,0.14)] focus:outline-none"
        />
      </div>

      <div className="mb-9">
        <label className="mb-[13px] block text-[11px] font-semibold tracking-[1.1px] text-[#4a4643] uppercase">
          Elige un emoji
        </label>
        <div className="grid grid-cols-4 gap-[10px]">
          {EMOJIS.map((emoji) => {
            const isSelected = emoji === selectedEmoji;
            return (
              <button
                key={emoji}
                type="button"
                onClick={() => setSelectedEmoji(emoji)}
                className={
                  isSelected
                    ? "flex h-[70px] items-center justify-center rounded-card-md border-2 border-gold bg-[#fdf7ec] text-[28px] shadow-emoji-active"
                    : "flex h-[70px] items-center justify-center rounded-card-md border-[1.5px] border-[#e5e1da] bg-white text-[28px] transition hover:border-gold hover:bg-[#fdf7ec]"
                }
              >
                {emoji}
              </button>
            );
          })}
        </div>
      </div>

      {state.error && (
        <p className="mb-4 text-sm text-red-special">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-btn bg-navy-deep py-[17px] text-base font-semibold tracking-[0.1px] text-white transition-colors hover:bg-navy-hover active:scale-[0.985] disabled:opacity-60"
      >
        Enviar mi deseo ✨
      </button>
    </form>
  );
}
