import Link from "next/link";
import { FloatingParticles } from "@/components/FloatingParticles";

export default function WelcomePage() {
  return (
    <div className="w-full max-w-[380px] font-sans">
      <div className="relative flex min-h-screen flex-col overflow-hidden bg-[linear-gradient(170deg,#1f0d38_0%,#1a0a2e_55%,#130720_100%)]">
        <FloatingParticles />

        <div className="relative z-10 flex flex-1 animate-fade-slide-up flex-col items-center justify-center px-7 pt-[88px] pb-11 text-center">
          <div className="mb-[38px] inline-flex items-center gap-[9px] rounded-pill border border-[rgba(201,169,110,0.28)] bg-[rgba(201,169,110,0.1)] px-[22px] py-[9px]">
            <span className="text-sm">✨</span>
            <span className="text-xs font-medium tracking-[2px] text-gold uppercase">
              Primer año
            </span>
            <span className="text-sm">✨</span>
          </div>

          <h1 className="mb-[18px] font-display text-[54px] leading-none font-bold tracking-[-1.5px] text-white">
            Sebastián
            <br />
            cumple 1
          </h1>

          <p className="mb-[34px] text-[17px] leading-[1.4] font-light tracking-[0.2px] text-[rgba(201,169,110,0.75)] italic">
            Un año de amor, risas y magia
          </p>

          <div className="inline-flex items-center rounded-pill border-[1.5px] border-[rgba(201,169,110,0.32)] bg-[rgba(201,169,110,0.07)] px-[30px] py-[13px]">
            <span className="font-display text-base font-medium tracking-[4.5px] text-gold">
              22 · Junio · 2026
            </span>
          </div>
        </div>

        <div className="relative z-10 rounded-t-[28px] bg-bg-bottom-card px-6 pb-[52px] shadow-bottom-card">
          <div className="mx-auto mt-[18px] mb-[26px] h-1 w-8 rounded-full bg-[#e0dbd5]" />
          <p className="mb-[26px] text-center text-sm leading-[1.7] text-text-secondary">
            Comparte un deseo especial para Sebastián y revive los momentos
            más mágicos de su primer año de vida.
          </p>
          <Link
            href="/deseo"
            className="mb-3 block w-full rounded-btn bg-navy-deep py-[17px] text-center text-base font-semibold tracking-[0.1px] text-white transition-colors hover:bg-navy-hover active:scale-[0.985]"
          >
            Dejar mi deseo
          </Link>
          <Link
            href="/album"
            className="block w-full rounded-btn border-[1.5px] border-[rgba(26,10,46,0.18)] py-[17px] text-center text-base font-medium text-navy-deep transition-colors hover:bg-[rgba(26,10,46,0.04)]"
          >
            Ver el álbum
          </Link>
        </div>
      </div>
    </div>
  );
}
