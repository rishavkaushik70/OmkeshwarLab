"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { popularTestExamples } from "@/data/popular-tests";
import { SectionReveal } from "@/components/sections/SectionReveal";

export function PopularTests() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="popular-tests" aria-labelledby="popular-tests-heading" className="contrast-section py-16 sm:py-20 lg:py-24">
      <div className="page-shell">
        <SectionReveal className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end lg:mb-14">
          <div className="max-w-2xl">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-[var(--accent)]">Test discovery</p>
            <h2 id="popular-tests-heading" className="font-editorial text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.12] tracking-[-0.035em]">Explore Our Popular Tests</h2>
          </div>
          <p className="max-w-sm text-xs leading-5 text-[var(--contrast-muted)] sm:text-[13px] sm:leading-6">Example listings only. Confirm availability and testing location with the laboratory.</p>
        </SectionReveal>

        <div className="grid border-l border-t border-[var(--contrast-border)] sm:grid-cols-2">
          {popularTestExamples.map((test, index) => {
            const expanded = expandedId === test.id;
            const detailsId = `test-details-${test.id}`;
            return (
              <SectionReveal key={test.id} delay={index * 0.04} className="border-b border-r border-[var(--contrast-border)] px-5 py-5 sm:px-7 sm:py-7 lg:px-9 lg:py-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">{test.category}</p>
                    <h3 className="font-editorial text-[20px] leading-tight sm:text-[23px]">{test.name}</h3>
                  </div>
                  <span className="mt-1 shrink-0 border border-[var(--contrast-border)] px-2 py-1 text-[9px] uppercase tracking-[0.09em] text-[var(--contrast-muted)]">{test.listingStatus}</span>
                </div>
                <p className="mt-4 text-xs leading-5 text-[var(--contrast-muted)] sm:text-[13px]">{test.description}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--contrast-border)] pt-4">
                  <span className="text-[10px] font-medium text-[var(--contrast-muted)] sm:text-[11px]">{test.testingMode}</span>
                  <button type="button" aria-expanded={expanded} aria-controls={detailsId} onClick={() => setExpandedId(expanded ? null : test.id)} className="focus-ring inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--contrast-fg)] hover:text-[var(--accent)]">
                    {expanded ? "Hide details" : "View details"} <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                </div>
                <p id={detailsId} hidden={!expanded} className="mt-3 border-l border-[var(--accent)] pl-3 text-[11px] leading-5 text-[var(--contrast-muted)]">Demonstration data only. Availability, preparation guidance, pricing and processing location must be confirmed with Omkareshwar Lab.</p>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
