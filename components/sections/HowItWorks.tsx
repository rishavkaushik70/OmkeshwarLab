import { SectionReveal } from "@/components/sections/SectionReveal";

const steps = [
  { number: "01", title: "Choose Your Test", detail: "Browse the test list and confirm availability with the laboratory." },
  { number: "02", title: "Book Your Appointment", detail: "Get in touch to discuss booking and collection options." },
  { number: "03", title: "Sample Collection", detail: "Visit the lab or ask whether home collection is available." },
  { number: "04", title: "Testing & Report", detail: "Your sample is tested in-house or through a partner lab, as applicable." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="journey-heading" className="py-16 sm:py-20 lg:py-24">
      <div className="page-shell">
        <SectionReveal className="mb-10 max-w-2xl sm:mb-14">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-[var(--accent)]">What to expect</p>
          <h2 id="journey-heading" className="font-editorial text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.12] tracking-[-0.035em] text-[var(--foreground)]">Your Testing Journey, Made Simple</h2>
        </SectionReveal>

        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-4 left-[18px] top-4 w-px bg-[var(--border)] md:bottom-auto md:left-0 md:right-0 md:top-[19px] md:h-px md:w-auto" />
          <ol className="relative grid gap-0 md:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.number} className="relative pb-7 pl-12 last:pb-0 md:pb-0 md:pl-0 md:pr-5 lg:pr-9">
                <SectionReveal delay={index * 0.06}>
                  <span className="absolute left-0 top-0 flex size-[38px] items-center justify-center bg-[var(--background)] font-editorial text-[12px] text-[var(--accent)] ring-1 ring-[var(--border)] md:relative md:mb-7">{step.number}</span>
                  <h3 className="font-editorial pt-1 text-[19px] leading-tight text-[var(--foreground)] sm:text-[21px]">{step.title}</h3>
                  <p className="mt-2 max-w-[260px] text-xs leading-5 text-[var(--muted)] sm:text-[13px]">{step.detail}</p>
                </SectionReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
