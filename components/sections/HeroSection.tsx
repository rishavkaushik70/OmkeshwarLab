"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const services = [
  { title: "Selected tests", detail: "Processed in our laboratory" },
  { title: "Partner laboratories", detail: "For tests handled off-site" },
  { title: "Home collection", detail: "Subject to availability" },
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const enter = (delay: number) => reduceMotion ? {} : {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.48, delay, ease: "easeOut" as const },
  };

  return (
    <section id="home" className="relative overflow-hidden pb-12 pt-9 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
      <div className="page-shell grid items-center gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-12 xl:gap-20">
        <div className="relative z-10 py-2 lg:py-8">
          <motion.p {...enter(0)} className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[var(--accent)] sm:mb-8 sm:text-[11px]">
            <span className="h-px w-7 bg-[var(--accent)]" aria-hidden="true" />
            Diagnostic care <span className="text-[var(--muted)]">· Arrah, Bihar</span>
          </motion.p>

          <motion.h1 {...enter(0.07)} className="font-editorial max-w-[670px] text-[clamp(2.85rem,5.2vw,5.1rem)] font-medium leading-[1.04] tracking-[-0.045em] text-[var(--foreground)]">
            Better Health<br />Begins With<br />
            <span className="text-[var(--accent)]">Better Diagnostics.</span>
          </motion.h1>

          <motion.p id="about" {...enter(0.14)} className="mt-6 max-w-[510px] text-[14px] leading-7 text-[var(--muted)] sm:mt-7 sm:text-[15px] sm:leading-[1.85]">
            Making diagnostic testing more accessible through in-house laboratory facilities and trusted laboratory partnerships.
          </motion.p>

          <motion.div {...enter(0.21)} className="mt-7 flex flex-col items-stretch gap-4 min-[420px]:flex-row min-[420px]:items-center sm:mt-8">
            <a href="#popular-tests" className="on-primary focus-ring group inline-flex min-h-12 items-center justify-center gap-3 bg-[var(--primary)] px-5 text-[13px] font-semibold transition-colors hover:bg-[var(--primary-strong)] sm:px-6">
              Explore Diagnostic Tests <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href="#contact" className="focus-ring group inline-flex min-h-12 items-center justify-center gap-2 border border-[var(--border)] px-5 text-[13px] font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-6">
              Book a Test <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div {...enter(0.28)} id="tests" className="mt-9 border-t border-[var(--border)] pt-5 sm:mt-11 sm:pt-6">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">A considered approach to testing</p>
            <div className="grid gap-y-4 min-[520px]:grid-cols-3 min-[520px]:gap-x-4">
              {services.map((service, index) => (
                <div key={service.title} id={index === 2 ? "home-collection" : undefined} className="min-w-0 border-l border-[var(--border)] pl-3.5 first:border-[var(--accent)] sm:pl-4">
                  <p className="text-[12px] font-semibold text-[var(--foreground)] sm:text-[13px]">{service.title}</p>
                  <p className="mt-1 text-[10px] leading-4 text-[var(--muted)] sm:text-[11px]">{service.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.figure
          className="relative mx-auto w-full max-w-[650px] lg:mx-0 lg:max-w-none"
          initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(0 0 0 8%)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.12, ease: "easeOut" }}
        >
          <div className="photo-frame relative aspect-[4/3] overflow-hidden sm:aspect-[1.1/1] lg:aspect-[0.92/1]">
            <Image
              src="/laboratory-technician.webp"
              alt="A laboratory technician wearing gloves while working inside a laboratory hood"
              fill
              priority
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 52vw"
              className="object-cover object-[center_43%]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#102a33]/35 to-transparent" />
            <span className="absolute bottom-4 left-4 text-[9px] font-medium uppercase tracking-[0.14em] text-white/90 sm:bottom-5 sm:left-5">Laboratory work</span>
          </div>
          <figcaption className="mt-2 text-right text-[10px] text-[var(--muted)]">Representative image</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
