import { ArrowUpRight, Beaker, ClipboardList, Microscope, TestTube2 } from "lucide-react";
import { SectionReveal } from "@/components/sections/SectionReveal";

const otherCategories = [
  { number: "02", title: "Urine Testing", detail: "Explore urine testing services and ask our team about availability.", icon: Beaker, id: "urine-testing" },
  { number: "03", title: "Health Checkup Packages", detail: "Contact the laboratory to learn which checkup options are currently available.", icon: ClipboardList, id: "health-packages" },
  { number: "04", title: "Specialized Diagnostic Tests", detail: "Ask about tests that may be handled through partner laboratories.", icon: TestTube2, id: "specialized-tests" },
];

export function DiagnosticServices() {
  return (
    <section aria-labelledby="services-heading" className="bg-[var(--surface-muted)] py-16 sm:py-20 lg:py-24">
      <div className="page-shell">
        <SectionReveal className="mb-9 max-w-2xl sm:mb-12 lg:mb-14">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-[var(--accent)]">Our diagnostic services</p>
          <h2 id="services-heading" className="font-editorial text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.12] tracking-[-0.035em] text-[var(--foreground)]">Diagnostic Services for Your Everyday Health</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-[15px] sm:leading-7">Explore our diagnostic services designed to make routine health testing more accessible and convenient.</p>
        </SectionReveal>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 xl:gap-20">
          <SectionReveal className="flex min-h-[285px] flex-col justify-between border-t-2 border-[var(--accent)] bg-[var(--background)] p-6 sm:min-h-[320px] sm:p-8 lg:p-9">
            <div className="flex items-start justify-between">
              <span className="font-editorial text-sm text-[var(--accent)]">01 / Blood & pathology</span>
              <Microscope size={30} strokeWidth={1.35} className="text-[var(--accent)]" aria-hidden="true" />
            </div>
            <div className="pt-8">
              <h3 className="font-editorial max-w-sm text-[27px] leading-[1.1] text-[var(--foreground)] sm:text-[34px]">Blood Tests & Pathology</h3>
              <p className="mt-3 max-w-md text-xs leading-5 text-[var(--muted)] sm:text-[13px]">Browse routine pathology investigations and blood test listings.</p>
              <a href="#popular-tests" className="focus-ring mt-5 inline-flex items-center gap-2 text-[11px] font-semibold text-[var(--accent)] sm:text-xs">Explore tests <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </SectionReveal>

          <div className="flex flex-col border-t border-[var(--border)]">
            {otherCategories.map(({ number, title, detail, icon: Icon, id }, index) => (
              <SectionReveal key={id} delay={index * 0.05} className="grid flex-1 grid-cols-[32px_1fr] gap-x-4 border-b border-[var(--border)] py-5 sm:grid-cols-[44px_1fr_auto] sm:items-center sm:gap-x-5 sm:py-6">
                <span className="font-editorial text-[12px] text-[var(--accent)]">{number}</span>
                <div className="min-w-0">
                  <h3 id={id} className="font-editorial text-[19px] leading-tight text-[var(--foreground)] sm:text-[21px]">{title}</h3>
                  <p className="mt-1.5 max-w-lg text-[11px] leading-5 text-[var(--muted)] sm:text-xs">{detail}</p>
                  <a href="#popular-tests" className="focus-ring mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold text-[var(--accent)] sm:hidden">Explore tests <ArrowUpRight size={13} aria-hidden="true" /></a>
                </div>
                <div className="col-start-2 mt-3 flex items-center justify-between sm:col-start-3 sm:mt-0 sm:gap-5">
                  <a href="#popular-tests" className="focus-ring hidden items-center gap-1.5 text-[10px] font-semibold text-[var(--accent)] sm:inline-flex">Explore tests <ArrowUpRight size={13} aria-hidden="true" /></a>
                  <Icon size={22} strokeWidth={1.4} className="text-[var(--muted)]" aria-hidden="true" />
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
