import Link from "next/link";
import { ArrowRight, MoveUpRight } from "lucide-react";
import { SectionReveal } from "@/components/sections/SectionReveal";

export function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-heading" className="contrast-section relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="page-shell relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-16">
        <SectionReveal className="relative z-10 max-w-3xl">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">A considered next step</p>
          <h2 id="final-cta-heading" className="font-editorial max-w-3xl text-[clamp(2.35rem,5.2vw,4.6rem)] leading-[1.04] tracking-[-0.04em]">
            Your Health Deserves Attention.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-[var(--contrast-muted)] sm:text-base sm:leading-7">
            Take the next step towards convenient diagnostic testing with Omkareshwar Lab.
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-9">
            <Link href="#popular-tests" className="focus-ring group inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-[#9bd4c7] px-5 text-[12px] font-semibold text-[#0c1823] transition-colors hover:bg-[#b4e5d9] sm:px-6">
              Explore Our Tests <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link href="#contact" className="focus-ring inline-flex min-h-12 items-center justify-center gap-3 rounded-sm border border-[var(--contrast-border)] px-5 text-[12px] font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-6">
              Contact Our Lab <MoveUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08} className="hidden justify-self-center lg:block">
          <div aria-hidden="true" className="relative flex size-[210px] items-center justify-center rounded-full border border-[var(--contrast-border)]">
            <div className="absolute size-[148px] rounded-full border border-[var(--contrast-border)]" />
            <div className="absolute size-[82px] rounded-full border border-[var(--accent)]/70" />
            <span className="font-editorial relative text-[54px] leading-none text-[var(--accent)]">03</span>
            <span className="absolute -right-2 top-8 flex size-9 items-center justify-center rounded-full bg-[var(--contrast-bg)] text-[var(--accent)]"><MoveUpRight size={17} /></span>
          </div>
        </SectionReveal>
      </div>
      <div aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full bg-[var(--contrast-border)]" />
    </section>
  );
}
