import { ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import { MapPlaceholder } from "@/components/sections/MapPlaceholder";
import { SectionReveal } from "@/components/sections/SectionReveal";

const contactDetails = [
  { label: "Phone", value: "Phone number to be confirmed", icon: Phone },
  { label: "Address", value: "Street address to be confirmed", icon: MapPin },
  { label: "Working hours", value: "Working hours to be confirmed", icon: Clock3 },
];

export function ContactLocation() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-[var(--surface-muted)] py-16 sm:py-20 lg:py-24">
      <div className="page-shell">
        <SectionReveal className="mb-9 max-w-3xl sm:mb-12">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-[var(--accent)]">Contact & location</p>
          <h2 id="contact-heading" className="font-editorial text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.1] tracking-[-0.035em] text-[var(--foreground)]">Find Us. We&apos;re Here to Help.</h2>
        </SectionReveal>

        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
          <SectionReveal className="flex flex-col border border-[var(--border)] bg-[var(--background)] p-6 sm:p-8 lg:p-9">
            <div id="contact-details" className="flex h-full flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">The laboratory</p>
                <h3 className="font-editorial mt-2 text-[26px] leading-tight text-[var(--foreground)] sm:text-[30px]">Omkareshwar Lab</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">Arrah, Bihar</p>
              </div>
              <span className="hidden size-11 shrink-0 items-center justify-center border border-[var(--border)] text-[var(--accent)] sm:flex"><MapPin size={20} strokeWidth={1.5} aria-hidden="true" /></span>
            </div>

            <ul className="my-2 divide-y divide-[var(--border)]">
              {contactDetails.map(({ label, value, icon: Icon }) => (
                <li key={label} className="flex items-start gap-3 py-4">
                  <Icon size={17} strokeWidth={1.55} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">{label}</p>
                    <p className="mt-1 text-[13px] leading-5 text-[var(--foreground)]">{value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <a href="#contact-details" className="on-primary focus-ring group mt-auto inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-sm bg-[var(--primary)] px-5 text-xs font-semibold transition-colors hover:bg-[var(--primary-strong)]">
              Contact Our Lab <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <p className="mt-3 text-[10px] leading-5 text-[var(--muted)]">Contact details will be updated after they are confirmed.</p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.06}>
            <MapPlaceholder />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
