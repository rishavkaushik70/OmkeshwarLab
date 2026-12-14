"use client";

import Link from "next/link";
import { useState } from "react";
import { ClipboardList, FileDown, FileUp, Microscope } from "lucide-react";

const actions = [
  { label: "Book a Test", href: "#popular-tests", icon: Microscope },
  { label: "Health Packages", href: "#health-packages", icon: ClipboardList },
];

export function QuickActions() {
  const [notice, setNotice] = useState("");

  return (
    <div>
      <nav aria-label="Quick actions" className="contrast-section grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--contrast-border)] md:grid-cols-4">
        {actions.map(({ label, href, icon: Icon }) => (
          <Link key={label} href={href} className={`focus-ring flex min-h-[94px] flex-col items-center justify-center gap-2 px-3 py-4 text-center transition-colors hover:bg-white/10 ${label === "Book a Test" ? "border-b border-r border-[var(--contrast-border)]" : "border-b border-[var(--contrast-border)]"} md:border-b-0 md:border-r md:border-[var(--contrast-border)]`}>
            <Icon size={21} strokeWidth={1.55} className="text-[var(--accent)]" aria-hidden="true" />
            <span className="text-[11px] font-semibold sm:text-xs">{label}</span>
          </Link>
        ))}
        <button type="button" onClick={() => setNotice("Patient portal coming soon. Report downloads are not available yet.")} className="focus-ring flex min-h-[94px] flex-col items-center justify-center gap-2 border-r border-[var(--contrast-border)] px-3 py-4 text-center transition-colors hover:bg-white/10 md:border-b-0">
          <FileDown size={21} strokeWidth={1.55} className="text-[var(--accent)]" aria-hidden="true" />
          <span className="text-[11px] font-semibold sm:text-xs">Download Report</span>
        </button>
        <button type="button" onClick={() => setNotice("Prescription uploads are not available yet. Please contact the laboratory for assistance.")} className="focus-ring flex min-h-[94px] flex-col items-center justify-center gap-2 px-3 py-4 text-center transition-colors hover:bg-white/10 md:border-b-0 md:border-r-0">
          <FileUp size={21} strokeWidth={1.55} className="text-[var(--accent)]" aria-hidden="true" />
          <span className="text-[11px] font-semibold sm:text-xs">Upload Prescription</span>
        </button>
      </nav>
      <p role="status" aria-live="polite" className="mt-2 min-h-5 text-center text-[11px] text-[var(--muted)]">{notice}</p>
    </div>
  );
}
