import { Home, Microscope, Network } from "lucide-react";
import { SectionReveal } from "@/components/sections/SectionReveal";

const highlights = [
  { number: "01", title: "In-house diagnostic testing", detail: "Selected tests are processed using our laboratory's own facilities.", icon: Microscope },
  { number: "02", title: "Partner laboratory testing", detail: "Additional testing is supported through a partner laboratory in Patna.", icon: Network },
  { number: "03", title: "Home sample collection", detail: "Collection at home may be arranged, subject to availability.", icon: Home },
];

export function TrustHighlights() {
  return (
    <section aria-label="Our services at a glance" className="border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="page-shell grid divide-y divide-[var(--border)] md:grid-cols-3 md:divide-x md:divide-y-0">
        {highlights.map(({ number, title, detail, icon: Icon }, index) => (
          <SectionReveal key={number} delay={index * 0.06} className="flex min-h-[142px] items-center gap-4 py-6 md:px-6 md:first:pl-0 md:last:pr-0 lg:py-8">
            <Icon className="shrink-0 text-[var(--accent)]" size={23} strokeWidth={1.5} aria-hidden="true" />
            <div className="min-w-0">
              <div className="mb-1 flex items-baseline gap-2">
                <span className="font-editorial text-[11px] text-[var(--accent)]">{number}</span>
                <h2 className="text-[13px] font-semibold text-[var(--foreground)] sm:text-sm">{title}</h2>
              </div>
              <p className="max-w-[310px] text-[11px] leading-5 text-[var(--muted)] sm:text-xs">{detail}</p>
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
