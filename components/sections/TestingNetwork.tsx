import { ArrowRight, Microscope, Network } from "lucide-react";
import { SectionReveal } from "@/components/sections/SectionReveal";

export function TestingNetwork() {
  return (
    <section aria-labelledby="network-heading" className="bg-[var(--surface-muted)] py-16 sm:py-20 lg:py-24">
      <div className="page-shell">
        <SectionReveal className="mb-10 max-w-3xl sm:mb-14">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-[var(--accent)]">How testing is supported</p>
          <h2 id="network-heading" className="font-editorial text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.12] tracking-[-0.035em] text-[var(--foreground)]">Combining Local Care With Trusted Laboratory Partnerships</h2>
        </SectionReveal>

        <div className="relative grid border border-[var(--border)] bg-[var(--background)] md:grid-cols-[1fr_auto_1fr]">
          <SectionReveal className="p-6 sm:p-8 lg:p-10">
            <div className="mb-9 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">01 · Local facility</span>
              <Microscope size={22} strokeWidth={1.45} className="text-[var(--accent)]" aria-hidden="true" />
            </div>
            <h3 className="font-editorial text-2xl leading-tight text-[var(--foreground)] sm:text-[28px]">In-house Testing Facilities</h3>
            <p className="mt-3 max-w-md text-xs leading-6 text-[var(--muted)] sm:text-[13px]">Omkareshwar Lab operates its own facilities for selected diagnostic tests. Testing location can vary by test and should be confirmed when booking.</p>
          </SectionReveal>

          <div aria-hidden="true" className="relative flex items-center justify-center border-y border-[var(--border)] px-6 py-3 text-[var(--accent)] md:border-x md:border-y-0 md:px-4 md:py-0">
            <span className="absolute inset-x-6 top-1/2 hidden h-px bg-[var(--border)] md:block" />
            <span className="absolute bottom-3 left-1/2 top-3 w-px bg-[var(--border)] md:hidden" />
            <span className="relative z-10 flex size-9 items-center justify-center border border-[var(--border)] bg-[var(--background)]"><ArrowRight size={16} aria-hidden="true" /></span>
          </div>

          <SectionReveal delay={0.08} className="p-6 sm:p-8 lg:p-10">
            <div className="mb-9 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">02 · Partner network</span>
              <Network size={22} strokeWidth={1.45} className="text-[var(--accent)]" aria-hidden="true" />
            </div>
            <h3 className="font-editorial text-2xl leading-tight text-[var(--foreground)] sm:text-[28px]">Partner Laboratory Network</h3>
            <p className="mt-3 max-w-md text-xs leading-6 text-[var(--muted)] sm:text-[13px]">Other samples are forwarded to Omkareshwar Lab’s Thyrocare partner laboratory in Patna. This partnership supports a wider selection of diagnostic testing services.</p>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
