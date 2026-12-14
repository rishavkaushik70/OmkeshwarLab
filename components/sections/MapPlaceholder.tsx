import { MapPin } from "lucide-react";

export function MapPlaceholder() {
  return (
    <div role="img" aria-label="Map placeholder. The exact laboratory address is awaiting confirmation." className="relative isolate flex min-h-[270px] items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--surface-muted)] p-6 sm:min-h-[340px]">
      <svg aria-hidden="true" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full text-[var(--border)]">
        <path d="M-40 82 128 170l110-48 140 68 115-95 190 82M-32 278l157-61 112 84 136-52 133 65 174-90M118-30l-8 177 76 105-30 180M332-25l-40 111 42 108-18 96 79 160M530-25l-44 151 46 118-16 177" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="10 12" />
        <path d="m28 350 135-74 90 17 99-68 126 24 139-74M260-18l21 76 98 50 72 91 99 35" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 10" />
      </svg>
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--background)]/45" />
      <div className="relative max-w-sm border border-[var(--border)] bg-[var(--surface)]/95 px-6 py-5 text-center shadow-sm sm:px-8 sm:py-6">
        <span className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]"><MapPin size={19} strokeWidth={1.6} aria-hidden="true" /></span>
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">Map placeholder</p>
        <p className="font-editorial mt-2 text-xl leading-tight text-[var(--foreground)]">Location details to be confirmed</p>
        <p className="mt-2 text-[11px] leading-5 text-[var(--muted)]">A verified street address is needed before adding map directions.</p>
      </div>
    </div>
  );
}
