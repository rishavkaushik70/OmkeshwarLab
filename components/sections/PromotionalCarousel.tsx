"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { promotionalSlides } from "@/data/promotional-slides";

export function PromotionalCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const activeSlide = promotionalSlides[activeIndex];

  useEffect(() => {
    if (isHovered || userPaused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % promotionalSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isHovered, userPaused, reduceMotion]);

  function showSlide(index: number) {
    setActiveIndex((index + promotionalSlides.length) % promotionalSlides.length);
    setUserPaused(true);
  }

  const copyPosition = activeSlide.copyPlacement === "bottom"
    ? "inset-x-5 bottom-12 max-w-xl sm:inset-x-8 sm:bottom-14 lg:inset-x-10"
    : "left-5 top-1/2 max-w-[min(76%,370px)] -translate-y-1/2 sm:left-8 lg:left-10";

  return (
    <section
      aria-label="Promotional offers"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setUserPaused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setUserPaused(false);
        }
      }}
      className="relative aspect-[1.05/1] min-h-[310px] overflow-hidden rounded-2xl bg-[var(--surface-muted)] sm:aspect-[1.65/1] sm:min-h-[370px] lg:aspect-auto lg:min-h-[410px]"
    >
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={activeSlide.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${promotionalSlides.length}`}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.38, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.imageAlt}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1023px) 100vw, 62vw"
            className="object-cover"
          />
          <div aria-hidden="true" className={`absolute inset-0 ${activeSlide.copyPlacement === "bottom" ? "carousel-scrim-bottom" : "carousel-scrim-left"}`} />
          <div className={`absolute ${copyPosition}`}>
            <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#bce2d7] sm:text-[10px]">Omkareshwar Lab <span className="text-white/70">· Arrah, Bihar</span></p>
            <h2 className="font-editorial text-[clamp(1.65rem,3.25vw,2.55rem)] leading-[1.08] tracking-[-0.025em] text-white">{activeSlide.headline}</h2>
            <p className="mt-3 max-w-[440px] text-xs leading-5 text-white/90 sm:text-[13px] sm:leading-6">{activeSlide.description}</p>
            <Link href={activeSlide.href} className="focus-ring on-primary mt-5 inline-flex min-h-10 items-center gap-2 rounded-md bg-[#9bd4c7] px-4 text-[11px] font-semibold transition-colors hover:bg-[#b4e5d9] sm:min-h-11 sm:px-5 sm:text-xs">
              {activeSlide.ctaLabel} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>

      <button type="button" aria-label="Previous promotion" onClick={() => showSlide(activeIndex - 1)} className={`focus-ring absolute left-3 z-10 flex size-9 items-center justify-center rounded-full border border-white/35 bg-[#0b2532]/55 text-white transition-colors hover:bg-[#0b2532]/85 sm:left-4 sm:size-10 ${activeSlide.copyPlacement === "bottom" ? "top-3 sm:top-4" : "top-1/2 -translate-y-1/2"}`}>
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Next promotion" onClick={() => showSlide(activeIndex + 1)} className={`focus-ring absolute right-3 z-10 flex size-9 items-center justify-center rounded-full border border-white/35 bg-[#0b2532]/55 text-white transition-colors hover:bg-[#0b2532]/85 sm:right-4 sm:size-10 ${activeSlide.copyPlacement === "bottom" ? "top-3 sm:top-4" : "top-1/2 -translate-y-1/2"}`}>
        <ChevronRight size={20} aria-hidden="true" />
      </button>
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 sm:bottom-4" aria-label="Choose a promotion">
        {promotionalSlides.map((slide, index) => (
          <button key={slide.id} type="button" aria-label={`Show promotion ${index + 1}`} aria-current={index === activeIndex ? "true" : undefined} onClick={() => showSlide(index)} className="focus-ring flex size-7 items-center justify-center rounded-full">
            <span className={`block h-2 rounded-full transition-all ${index === activeIndex ? "w-6 bg-[#9bd4c7]" : "w-2 bg-white/70 hover:bg-white"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
