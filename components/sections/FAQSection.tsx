"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SectionReveal } from "@/components/sections/SectionReveal";

const faqs = [
  {
    question: "What diagnostic services does Omkareshwar Lab offer?",
    answer: "The site describes blood tests and pathology, urine testing, health checkup packages, and specialized diagnostic tests. Please contact the laboratory to confirm current availability and where a specific test is processed.",
  },
  {
    question: "Which tests are performed in-house?",
    answer: "Selected diagnostic tests are processed at Omkareshwar Lab's own facility. The specific in-house test list should be confirmed with the laboratory before booking.",
  },
  {
    question: "Are some tests processed through Thyrocare?",
    answer: "Yes. Additional testing is supported through Omkareshwar Lab's Thyrocare partner laboratory in Patna. Contact the laboratory to confirm whether a particular test is handled there.",
  },
  {
    question: "Can I request home sample collection?",
    answer: "Home sample collection can be requested in Arrah, subject to service availability. Please contact the laboratory to confirm coverage and arrange a collection.",
  },
  {
    question: "How can I book a diagnostic test?",
    answer: "Contact the laboratory to discuss the test, booking, and collection options. The website's test and booking forms are previews and do not submit a real booking.",
  },
  {
    question: "How can I access my diagnostic report?",
    answer: "Please contact the laboratory to ask how to access your report. Online report downloads are not available on this website yet.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useReducedMotion();

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") nextIndex = (index + 1) % faqs.length;
    if (event.key === "ArrowUp") nextIndex = (index - 1 + faqs.length) % faqs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = faqs.length - 1;
    if (nextIndex !== null) {
      event.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section aria-labelledby="faq-heading" className="py-16 sm:py-20 lg:py-24">
      <div className="page-shell grid gap-9 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <SectionReveal className="max-w-md">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-[var(--accent)]">Helpful information</p>
          <h2 id="faq-heading" className="font-editorial text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.1] tracking-[-0.035em] text-[var(--foreground)]">Questions, Clearly Answered.</h2>
          <p className="mt-4 text-sm leading-6 text-[var(--muted)]">For details that depend on a specific test or service area, please contact the laboratory.</p>
        </SectionReveal>

        <div className="border-t border-[var(--border)]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const triggerId = `faq-trigger-${index + 1}`;
            const panelId = `faq-panel-${index + 1}`;

            return (
              <SectionReveal key={faq.question} delay={Math.min(index * 0.025, 0.1)}>
                <article className="border-b border-[var(--border)]">
                  <h3>
                    <button
                      ref={(element) => { triggerRefs.current[index] = element; }}
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      onKeyDown={(event) => moveFocus(event, index)}
                      className="focus-ring group flex min-h-[68px] w-full items-center justify-between gap-5 py-4 text-left sm:min-h-[76px] sm:py-5"
                    >
                      <span className="font-editorial text-[17px] leading-snug text-[var(--foreground)] sm:text-[19px]">{faq.question}</span>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
                        <Plus size={16} className={`transition-transform ${isOpen ? "rotate-45" : ""}`} aria-hidden="true" />
                      </span>
                    </button>
                  </h3>
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-5 pr-10 text-xs leading-6 text-[var(--muted)] sm:pb-6 sm:text-[13px]">{faq.answer}</p>
                  </motion.div>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
