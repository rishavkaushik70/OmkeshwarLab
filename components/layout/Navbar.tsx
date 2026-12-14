"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Microscope, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const links = [
  { label: "Home", href: "#home" },
  { label: "Our Tests", href: "#popular-tests" },
  { label: "Health Packages", href: "#health-packages" },
  { label: "Home Collection", href: "#home-collection" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      triggerRef.current?.focus();
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-md">
      <div className="page-shell flex h-[78px] items-center justify-between gap-4 lg:h-[86px]">
        <a href="#home" className="focus-ring flex shrink-0 items-center gap-3 rounded-sm" aria-label="Omkareshwar Lab home">
          <span className="flex size-10 items-center justify-center border border-[var(--border)] bg-[var(--primary)] text-[var(--background)] sm:size-11">
            <Microscope size={22} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold tracking-[-0.03em] text-[var(--foreground)] sm:text-base">Omkareshwar Lab</span>
            <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--muted)]">Pathology · Arrah</span>
          </span>
        </a>

        <nav className="hidden items-center gap-2 lg:flex xl:gap-4" aria-label="Main navigation">
          {links.map((link, index) => (
            <a key={link.label} href={link.href} aria-current={index === 0 ? "page" : undefined} className="focus-ring rounded-sm py-2 text-[12px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] aria-[current=page]:text-[var(--foreground)] xl:text-[13px]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a href="#contact" className="on-primary focus-ring hidden h-10 items-center gap-2 bg-[var(--primary)] px-3 text-[11px] font-semibold transition-colors hover:bg-[var(--primary-strong)] lg:inline-flex xl:px-4 xl:text-[12px]">
            Book a Test <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button ref={triggerRef} type="button" className="focus-ring inline-flex size-10 items-center justify-center border border-[var(--border)] text-[var(--foreground)] lg:hidden" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            onKeyDown={closeOnEscape}
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--background)] lg:hidden"
          >
            <div className="page-shell grid gap-x-8 gap-y-1 py-4 sm:grid-cols-2 lg:grid-cols-3">
              {links.map((link) => (
                <a key={link.label} href={link.href} onClick={() => setOpen(false)} className="focus-ring border-b border-[var(--border)] py-3 text-[13px] font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent)]">
                  {link.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="on-primary mt-3 inline-flex h-11 items-center justify-center gap-2 bg-[var(--primary)] px-4 text-[13px] font-semibold sm:col-span-2 lg:col-span-3">
                Book a Test <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
