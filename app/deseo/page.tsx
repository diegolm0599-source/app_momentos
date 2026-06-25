import Link from "next/link";
import { WishForm } from "@/components/WishForm";

export default function WishPage() {
  return (
    <div className="flex min-h-screen w-full max-w-[380px] flex-col bg-bg-app font-sans">
      <div className="flex-shrink-0 bg-navy-deep px-5 pt-5 pb-[30px]">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-[5px] rounded-[10px] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.08)] px-[14px] py-2 text-[13px] text-[rgba(255,255,255,0.6)] transition hover:bg-[rgba(255,255,255,0.12)]"
        >
          ← Volver
        </Link>
        <h2 className="font-display text-[30px] leading-[1.18] font-bold text-white">
          Tu deseo para
          <br />
          Sebastián ✨
        </h2>
      </div>

      <WishForm />
    </div>
  );
}
