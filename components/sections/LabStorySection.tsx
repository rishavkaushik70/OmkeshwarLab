"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, Check, Microscope } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { LabStoryErrorBoundary } from "@/components/sections/LabStoryErrorBoundary";
import { getLabStoryCopyIndex, getLabStoryPhase, labStoryCompletion, labStoryPhases } from "@/components/sections/lab-story-timeline";

function smooth(from: number, to: number, value: number) {
  const x = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

const subscribeToNothing = () => () => {};
const getClientHydrationState = () => true;
const getServerHydrationState = () => false;

const LabStoryCanvas = dynamic(() => import("@/components/three/LabStoryCanvas"), {
  ssr: false,
  loading: () => <SceneLoading />,
});

const copyPositions = [
  "left-[6vw] top-[17%] max-w-[min(74vw,760px)] text-left",
  "right-[6vw] top-[15%] max-w-[min(64vw,680px)] text-right",
  "left-[6vw] bottom-[18%] max-w-[min(70vw,760px)] max-[639px]:max-w-[53vw] text-left",
  "right-[6vw] top-[13%] max-w-[min(63vw,680px)] text-right",
  "left-[6vw] top-[44%] w-[min(53vw,780px)] -translate-y-1/2 text-left max-[639px]:left-1/2 max-[639px]:top-[38%] max-[639px]:w-[88vw] max-[639px]:-translate-x-1/2 max-[639px]:-translate-y-1/2 max-[639px]:text-center",
] as const;

function SceneLoading() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_50%_52%,rgb(68_121_120_/_18%),transparent_52%)]">
      <div className="relative grid size-40 place-items-center rounded-full border border-white/10 text-[#9dc8bd] sm:size-56">
        <span className="absolute inset-3 rounded-full border border-[#85b9ad]/20" />
        <Microscope size={62} strokeWidth={0.8} className="opacity-60 sm:size-[78px]" />
        <span className="absolute -bottom-8 text-[9px] uppercase tracking-[0.2em] text-white/55">Preparing the laboratory scene</span>
      </div>
    </div>
  );
}

function SceneFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center px-6 text-center">
      <div className="max-w-md">
        <Microscope size={34} strokeWidth={1} className="mx-auto text-[var(--story-accent)]" aria-hidden="true" />
        <p className="mt-4 font-editorial text-2xl text-[var(--story-fg)] sm:text-3xl">From sample to insight.</p>
        <p className="mt-2 text-xs leading-6 text-[var(--story-muted)]">Explore the four steps below, then browse our diagnostic tests.</p>
        <a href="#popular-tests" className="pointer-events-auto mt-5 inline-flex min-h-11 items-center gap-2 border-b border-[var(--story-accent)] text-xs font-semibold text-[var(--story-fg)]">
          Explore diagnostic tests <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function StaticStory() {
  return (
    <section aria-labelledby="lab-story-heading" className="contrast-section overflow-hidden border-y border-[var(--contrast-border)] py-16 sm:py-20 lg:py-24">
      <div className="page-shell">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">A considered laboratory process</p>
        <h2 id="lab-story-heading" className="font-editorial max-w-4xl text-[clamp(2.4rem,6vw,5rem)] leading-[0.98] tracking-[-0.045em]">From Every Sample to a Deeper Understanding.</h2>
        <ol className="mt-10 grid border-l border-t border-[var(--contrast-border)] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {labStoryPhases.map((phase, index) => (
            <li key={phase.eyebrow} className="border-b border-r border-[var(--contrast-border)] p-5 sm:p-7 lg:p-8">
              <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">0{index + 1} / {phase.eyebrow.split("·")[1]?.trim()}</p>
              <h3 className="font-editorial mt-5 text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.08] tracking-[-0.03em]">{phase.title}</h3>
              <p className="mt-3 text-xs leading-6 text-[var(--contrast-muted)]">{phase.description}</p>
            </li>
          ))}
        </ol>
        <a href="#popular-tests" className="focus-ring on-primary mt-8 inline-flex min-h-12 items-center gap-3 bg-[var(--accent)] px-5 text-xs font-semibold transition-opacity hover:opacity-85">
          Explore diagnostic tests <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function PhaseProgress({ active, complete }: { active: number; complete: boolean }) {
  return (
    <ol aria-label="Laboratory story progress" className="flex min-w-0 items-center gap-2 sm:gap-3">
      {labStoryPhases.map((phase, index) => (
        <li key={phase.eyebrow} className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span
            aria-current={active === index ? "step" : undefined}
            aria-label={`Stage ${index + 1}: ${phase.eyebrow.split("·")[1]?.trim()}`}
            className={`grid size-7 shrink-0 place-items-center rounded-full border text-[9px] font-semibold transition-colors ${
              index <= active ? "border-[var(--story-accent)] bg-[var(--story-accent)] text-[#07191d]" : "border-white/20 text-white/55"
            }`}
          >
            {complete && index === labStoryPhases.length - 1 ? <Check size={13} aria-hidden="true" /> : `0${index + 1}`}
          </span>
          {index < labStoryPhases.length - 1 && (
            <span aria-hidden="true" className="hidden h-px w-[clamp(1.2rem,4vw,4rem)] bg-white/15 sm:block">
              <span className={`block h-full bg-[var(--story-accent)] ${index < active ? "w-full" : index === active ? "w-1/2" : "w-0"}`} />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function LabStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const invalidateRef = useRef<(() => void) | null>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [copyIndex, setCopyIndex] = useState(0);
  const [focusReveal, setFocusReveal] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const themeReady = useSyncExternalStore(subscribeToNothing, getClientHydrationState, getServerHydrationState);
  const reduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const dark = themeReady && resolvedTheme === "dark";
  const palette = dark
    ? { background: "#07191d", foreground: "#f2f3ed", muted: "#a9bfba", accent: "#9bcfc0", floor: "#10272b" }
    : { background: "#e9efeb", foreground: "#17343a", muted: "#5c7374", accent: "#26756d", floor: "#dce7e2" };
  const storyStyle = {
    "--story-bg": palette.background,
    "--story-fg": palette.foreground,
    "--story-muted": palette.muted,
    "--story-accent": palette.accent,
    "--story-floor": palette.floor,
  } as CSSProperties;

  useEffect(() => {
    if (reduceMotion === true || !sectionRef.current || !pinRef.current) return;
    let cancelled = false;
    let context: { revert: () => void } | undefined;

    const createScrollTimeline = async () => {
      const [gsapModule, pluginModule] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !sectionRef.current || !pinRef.current) return;

      const gsap = gsapModule.gsap;
      const ScrollTrigger = pluginModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const section = sectionRef.current;
      const pinnedScene = pinRef.current;
      const driver = { progress: 0 };

      const sync = (progress: number) => {
        progressRef.current = progress;
        const nextPhase = getLabStoryPhase(progress);
        const nextCopy = getLabStoryCopyIndex(progress);
        const revealInProgress = progress >= 0.77 && progress < 0.936;
        setActive((current) => current === nextPhase ? current : nextPhase);
        setCopyIndex((current) => current === nextCopy ? current : nextCopy);
        setFocusReveal((current) => current === revealInProgress ? current : revealInProgress);
        if (lensRef.current) {
          const enter = smooth(0.785, 0.82, progress) * (1 - smooth(0.82, 0.845, progress));
          const exit = smooth(0.897, 0.91, progress) * (1 - smooth(0.91, 0.936, progress));
          lensRef.current.style.opacity = String(Math.max(enter, exit) * 0.72);
        }
        invalidateRef.current?.();
      };

      context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: pinnedScene,
            pinSpacing: true,
            start: () => `top top+=${window.innerWidth >= 1024 ? 86 : 78}`,
            end: () => `+=${Math.round(window.innerHeight * (window.innerWidth >= 768 ? 5.2 : 3.8))}`,
            scrub: 0.58,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline.to(driver, {
          progress: 1,
          duration: 0.82,
          ease: "none",
          onUpdate: () => sync(driver.progress),
        });
        timeline.to({}, { duration: 0.18, ease: "none" });
        sync(0);
        ScrollTrigger.refresh();
      }, section);
    };

    void createScrollTimeline();
    return () => {
      cancelled = true;
      context?.revert();
      progressRef.current = 0;
      invalidateRef.current = null;
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion === true || sceneReady || !sectionRef.current) return;
    const section = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSceneReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [reduceMotion, sceneReady]);

  if (reduceMotion === true) return <StaticStory />;

  const copy = copyIndex === 4 ? labStoryCompletion : labStoryPhases[copyIndex];
  const isComplete = copyIndex === 4;
  const yearlessCounter = isComplete ? "04 / 04" : `0${active + 1} / 04`;
  const copyVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.46, ease: "easeOut" } },
    focusing: { opacity: 0, y: 0, transition: { duration: 0.2, ease: "easeOut" } },
    complete: { opacity: 1, y: 0, transition: { delayChildren: 0.08, staggerChildren: 0.14 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.22, ease: "easeIn" } },
  } as const;
  const copyItemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: "easeOut" } },
    focusing: { opacity: 0, y: 0, transition: { duration: 0.18, ease: "easeOut" } },
    complete: { opacity: 1, y: 0, transition: { duration: 0.42, ease: "easeOut" } },
    exit: { opacity: 0, y: -6, transition: { duration: 0.18, ease: "easeIn" } },
  } as const;

  return (
    <section
      ref={sectionRef}
      aria-label="From sample to insight: an illustrative laboratory journey"
      className="relative isolate w-full max-w-full"
      style={storyStyle}
    >
      <div
        ref={pinRef}
        className="lab-story-frame relative h-[calc(100svh-78px)] min-h-[520px] w-full overflow-hidden lg:h-[calc(100svh-86px)]"
        style={{ background: "var(--story-bg)", color: "var(--story-fg)" }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_54%,rgb(105_173_155_/_13%),transparent_45%),linear-gradient(125deg,transparent_0%,rgb(9_36_41_/_12%)_48%,transparent_100%)]" />
          <div className="absolute -right-[20vw] top-[2%] h-[82vh] w-[82vh] rounded-full border border-white/[0.07]" />
          <div className="absolute -right-[8vw] top-[13%] h-[58vh] w-[58vh] rounded-full border border-[var(--story-accent)]/[0.13]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--story-accent)]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {sceneReady ? (
          <LabStoryErrorBoundary fallback={<SceneFallback />}>
            <LabStoryCanvas progressRef={progressRef} invalidateRef={invalidateRef} dark={dark} />
          </LabStoryErrorBoundary>
        ) : <SceneLoading />}

        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="absolute left-[6vw] top-[7%] flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--story-accent)] sm:left-[7vw] sm:text-[10px]">
            <span className="h-px w-7 bg-[var(--story-accent)]" aria-hidden="true" />
            Omkareshwar Lab <span className="hidden text-white/35 sm:inline">· Diagnostic process</span>
          </div>

          <span className="absolute right-[6vw] top-[7%] font-mono text-[9px] tracking-[0.12em] text-white/55 sm:right-[7vw] sm:text-[10px]">{yearlessCounter}</span>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={copyIndex}
              variants={copyVariants}
              initial="hidden"
              animate={isComplete ? "complete" : focusReveal ? "focusing" : "visible"}
              exit="exit"
              className={`absolute ${copyPositions[copyIndex]} ${isComplete ? "pointer-events-auto" : "pointer-events-none"}`}
              aria-live="polite"
              aria-atomic="true"
            >
              <motion.p variants={copyItemVariants} className={`text-[9px] font-semibold uppercase tracking-[0.19em] text-[var(--story-accent)] sm:text-[10px] ${isComplete ? "flex items-center justify-center gap-2 sm:justify-start" : ""}`}>
                {isComplete && <Check size={14} aria-hidden="true" />}
                {copy.eyebrow}
              </motion.p>
              <motion.h2
                id="lab-story-heading"
                variants={copyItemVariants}
                className={`font-editorial mt-3 text-[clamp(2.25rem,6.4vw,6.25rem)] leading-[0.96] tracking-[-0.055em] text-[var(--story-fg)] ${isComplete ? "max-w-full text-[clamp(2.3rem,6.4vw,6.2rem)] max-[639px]:text-[clamp(2.3rem,8vw,3.4rem)]" : ""}`}
              >
                {copy.title}
              </motion.h2>
              <motion.p variants={copyItemVariants} className={`mt-4 max-w-[480px] text-[11px] leading-6 text-[var(--story-muted)] sm:mt-5 sm:text-sm sm:leading-7 ${copyIndex === 1 || copyIndex === 3 ? "ml-auto" : ""} ${isComplete ? "max-w-[620px] text-[12px] sm:text-base" : ""}`}>
                {copy.description}
              </motion.p>
              {isComplete && (
                <motion.a variants={copyItemVariants} href="#popular-tests" className="focus-ring on-primary mt-7 inline-flex min-h-12 items-center justify-center gap-3 bg-[var(--story-accent)] px-5 text-[11px] font-semibold text-[#07191d] transition-transform hover:translate-y-[-2px] sm:mt-9 sm:px-7 sm:text-xs">
                  Explore diagnostic tests <ArrowRight size={15} aria-hidden="true" />
                </motion.a>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-[6%] left-[6vw] flex max-w-[88vw] items-center gap-4 sm:left-[7vw] sm:gap-6">
            <PhaseProgress active={active} complete={isComplete} />
            <span className="hidden items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-white/45 md:inline-flex">
              Scroll to explore <ArrowDown size={12} aria-hidden="true" />
            </span>
          </div>
          <p className="absolute bottom-[6.7%] right-[6vw] hidden text-right text-[8px] uppercase tracking-[0.13em] text-white/40 xl:block xl:right-[7vw] xl:text-[9px]">
            Illustrative laboratory visualization
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(circle_at_center,transparent_20%,var(--story-bg)_120%)]"
          style={{ opacity: isComplete ? 0.12 : 0.3 }}
        />
        <div
          ref={lensRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[15] opacity-0"
          style={{ background: "radial-gradient(circle at center, transparent 0%, transparent 13%, rgba(2, 8, 10, .48) 17%, rgba(2, 8, 10, .96) 27%, rgba(2, 8, 10, .64) 46%, transparent 75%)" }}
        >
          <span className="absolute left-1/2 top-1/2 size-[min(58vw,72vh)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 shadow-[0_0_60px_18px_rgba(0,0,0,.5)]" />
        </div>
      </div>
    </section>
  );
}
