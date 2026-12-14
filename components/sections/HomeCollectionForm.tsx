"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, House, LoaderCircle, MapPin, Phone, UserRound } from "lucide-react";
import { SectionReveal } from "@/components/sections/SectionReveal";
import { validateHomeCollectionRequest } from "@/lib/validation/home-collection";
import type { HomeCollectionErrors, HomeCollectionField, HomeCollectionRequest } from "@/lib/validation/home-collection";

type FormFeedback = { kind: "error" | "pending" | "success"; message: string } | null;

const emptyRequest: HomeCollectionRequest = { fullName: "", mobileNumber: "", area: "" };

export function HomeCollectionForm() {
  const [request, setRequest] = useState<HomeCollectionRequest>(emptyRequest);
  const [errors, setErrors] = useState<HomeCollectionErrors>({});
  const [feedback, setFeedback] = useState<FormFeedback>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const previewTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (previewTimer.current !== null) window.clearTimeout(previewTimer.current);
  }, []);

  function updateField(field: HomeCollectionField, value: string) {
    setRequest((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    if (feedback?.kind === "error") setFeedback(null);
  }

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateHomeCollectionRequest(request);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFeedback({ kind: "error", message: "Please check the highlighted fields." });
      return;
    }

    setIsSubmitting(true);
    setFeedback({ kind: "pending", message: "Preparing a local preview…" });
    previewTimer.current = window.setTimeout(() => {
      setRequest(emptyRequest);
      setIsSubmitting(false);
      setFeedback({
        kind: "success",
        message: "Demo confirmation: your details passed local validation. No request was submitted or stored.",
      });
      previewTimer.current = null;
    }, 500);
  }

  const fieldClass = "focus-ring min-h-11 w-full rounded-md border border-[var(--border)] bg-[var(--background)] py-2.5 pl-10 pr-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/75 disabled:opacity-60";

  return (
    <SectionReveal className="h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="border-b border-[var(--border)] bg-[var(--surface-muted)] px-5 py-4 sm:px-6 sm:py-5">
          <div className="flex items-center gap-2.5 text-[var(--accent)]">
            <House size={18} strokeWidth={1.7} aria-hidden="true" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em]">Home sample collection</p>
          </div>
          <h2 className="font-editorial mt-2 text-[23px] leading-tight text-[var(--foreground)] sm:text-[25px]">Book a Home Collection</h2>
          <p className="mt-2 text-xs leading-5 text-[var(--muted)]">Request convenient sample collection from the comfort of your home.</p>
        </div>

        <form id="home-collection-form" noValidate onSubmit={submitRequest} className="flex flex-1 flex-col gap-3.5 p-5 sm:gap-4 sm:p-6">
          <div>
            <label htmlFor="collection-name" className="mb-1.5 block text-[11px] font-semibold text-[var(--foreground)]">Full Name <span aria-hidden="true" className="text-[var(--accent)]">*</span></label>
            <div className="relative">
              <UserRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" aria-hidden="true" />
              <input id="collection-name" name="fullName" type="text" autoComplete="name" maxLength={100} required value={request.fullName} onChange={(event) => updateField("fullName", event.target.value)} aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "collection-name-error" : undefined} disabled={isSubmitting} placeholder="Enter your full name" className={fieldClass} />
            </div>
            {errors.fullName && <p id="collection-name-error" className="mt-1 text-[10px] text-red-700 dark:text-red-300">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="collection-mobile" className="mb-1.5 block text-[11px] font-semibold text-[var(--foreground)]">Mobile Number <span aria-hidden="true" className="text-[var(--accent)]">*</span></label>
            <div className="relative">
              <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" aria-hidden="true" />
              <input id="collection-mobile" name="mobileNumber" type="tel" autoComplete="tel-national" inputMode="numeric" maxLength={10} minLength={10} pattern="[6-9][0-9]{9}" required value={request.mobileNumber} onChange={(event) => updateField("mobileNumber", event.target.value.replace(/\D/g, "").slice(0, 10))} aria-invalid={Boolean(errors.mobileNumber)} aria-describedby={errors.mobileNumber ? "collection-mobile-error" : "collection-mobile-hint"} disabled={isSubmitting} placeholder="10-digit mobile number" className={fieldClass} />
            </div>
            {errors.mobileNumber ? <p id="collection-mobile-error" className="mt-1 text-[10px] text-red-700 dark:text-red-300">{errors.mobileNumber}</p> : <p id="collection-mobile-hint" className="mt-1 text-[10px] text-[var(--muted)]">Use a 10-digit Indian mobile number.</p>}
          </div>

          <div>
            <label htmlFor="collection-area" className="mb-1.5 block text-[11px] font-semibold text-[var(--foreground)]">Area / Locality <span className="font-normal text-[var(--muted)]">(Optional)</span></label>
            <div className="relative">
              <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" aria-hidden="true" />
              <input id="collection-area" name="area" type="text" autoComplete="address-level2" maxLength={100} value={request.area} onChange={(event) => updateField("area", event.target.value)} disabled={isSubmitting} placeholder="Enter your area or locality" className={fieldClass} />
            </div>
          </div>

          {feedback && <p role={feedback.kind === "error" ? "alert" : "status"} aria-live={feedback.kind === "error" ? "assertive" : "polite"} className={`flex items-start gap-2 text-[10px] leading-4 ${feedback.kind === "success" ? "text-[var(--accent)]" : feedback.kind === "error" ? "text-red-700 dark:text-red-300" : "text-[var(--muted)]"}`}>
            {feedback.kind === "success" && <CheckCircle2 size={14} className="mt-px shrink-0" aria-hidden="true" />}
            {feedback.kind === "pending" && <LoaderCircle size={14} className="mt-px shrink-0 animate-spin" aria-hidden="true" />}
            <span>{feedback.message}</span>
          </p>}

          <button type="submit" disabled={isSubmitting} className="on-primary focus-ring mt-auto inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-md bg-[var(--primary)] px-5 text-xs font-semibold transition-colors hover:bg-[var(--primary-strong)] disabled:cursor-wait disabled:opacity-70 sm:px-6">
            {isSubmitting ? "Preparing preview…" : "Request a Collection"}
          </button>
          <p className="text-[9px] leading-4 text-[var(--muted)]">This is a demo form. No personal information is sent or saved.</p>
        </form>
      </div>
    </SectionReveal>
  );
}
