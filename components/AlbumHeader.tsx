import Link from "next/link";

type AlbumTab = "album" | "deseos" | "organizador";

const TABS: { id: AlbumTab; label: string }[] = [
  { id: "album", label: "Álbum" },
  { id: "deseos", label: "Deseos" },
  { id: "organizador", label: "Organizador" },
];

interface AlbumHeaderProps {
  revealedCount: number;
  totalCount: number;
  activeTab: AlbumTab;
  onTabChange: (tab: AlbumTab) => void;
}

export function AlbumHeader({
  revealedCount,
  totalCount,
  activeTab,
  onTabChange,
}: AlbumHeaderProps) {
  const progress = totalCount > 0 ? (revealedCount / totalCount) * 100 : 0;

  return (
    <div className="sticky top-0 z-[100] shadow-header-sticky">
      <div className="bg-navy-deep px-5 pt-[18px] pb-4">
        <div className="mb-[14px] flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex flex-shrink-0 items-center gap-1 rounded-[8px] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.07)] px-3 py-[7px] text-xs text-[rgba(255,255,255,0.58)] transition hover:bg-[rgba(255,255,255,0.11)]"
          >
            ← Inicio
          </Link>
          <span className="flex-1 px-2 text-center font-display text-base font-semibold text-white">
            Momentos de Sebastián
          </span>
          <div className="w-[72px] flex-shrink-0" />
        </div>

        <div className="mb-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-[5px] rounded-pill border border-[rgba(34,197,94,0.18)] bg-[rgba(34,197,94,0.1)] px-[11px] py-1">
            <div className="h-[6px] w-[6px] animate-pulse-dot rounded-full bg-green-live" />
            <span className="text-[10px] font-semibold tracking-[1.2px] text-green-live-text">
              EN VIVO
            </span>
          </div>
          <span className="text-xs text-[rgba(255,255,255,0.48)]">
            {revealedCount} de {totalCount} recuerdos revelados
          </span>
        </div>

        <div className="h-1 overflow-hidden rounded-[3px] bg-[rgba(255,255,255,0.1)]">
          <div
            className="h-full rounded-[3px] bg-[linear-gradient(90deg,#c9a96e_0%,#e8c97a_100%)] transition-[width] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex border-b-[1.5px] border-[#e8e4df] bg-bg-app">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={
                isActive
                  ? "flex-1 border-b-2 border-gold py-[13px] text-[13px] font-semibold tracking-[0.1px] text-navy-deep transition-colors"
                  : "flex-1 border-b-2 border-transparent py-[13px] text-[13px] font-normal tracking-[0.1px] text-text-tertiary transition-colors"
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
