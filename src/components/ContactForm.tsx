"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Globe,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from "lucide-react";
import { GitHubIcon } from "./BrandLogo";
import { useI18n } from "./I18nProvider";
import {
  BUDGET_TIMELINES,
  COMPANY_INFO,
  PROJECT_TYPES,
} from "@/data/site-content";

interface InquiryData {
  name: string;
  email: string;
  projectType: string;
  budgetTimeline: string;
  details: string;
  companyWebsite: string;
}

interface SubmittedReceipt {
  id: string;
  createdAt: string;
  storage: string;
  data: InquiryData;
}

const INITIAL_DATA: InquiryData = {
  name: "",
  email: "",
  projectType: PROJECT_TYPES[0],
  budgetTimeline: BUDGET_TIMELINES[1],
  details: "",
  companyWebsite: "",
};

function buildMailtoHref(data: InquiryData): string {
  const subject = `[Project Inquiry] ${data.projectType} — ${data.name || "New Client"}`;
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Project Type: ${data.projectType}`,
    `Budget / Timeline: ${data.budgetTimeline}`,
    "",
    "Project Details:",
    data.details,
  ].join("\n");

  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const { t } = useI18n();
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const announceTimerRef = useRef<number | null>(null);

  const [formData, setFormData] = useState<InquiryData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<SubmittedReceipt | null>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
    const dirtyState = new WeakMap<
      HTMLElement,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<HTMLElement>();
    const announced = new WeakSet<HTMLElement>();

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) {
        el.setAttribute("aria-describedby", ids.join(" "));
      } else {
        el.removeAttribute("aria-describedby");
      }
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      const errorEl = errorId ? document.getElementById(errorId) : null;
      const announcer = announcerRef.current;
      if (!errorEl || !announcer) return;

      const labelEl = form.querySelector<HTMLLabelElement>(`label[for="${el.id}"]`);
      const labelPrefix = labelEl ? `${labelEl.textContent?.replace(/\*/g, "").trim()}: ` : "";

      if (announceTimerRef.current) window.clearTimeout(announceTimerRef.current);
      announcer.textContent = "";
      announceTimerRef.current = window.setTimeout(() => {
        announcer.textContent = `${labelPrefix}${errorEl.textContent?.trim() || ""}`;
      }, 450);
    };

    const syncControl = (
      el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
      shouldAnnounce = false
    ) => {
      const isInvalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");

      if (isInvalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    const controls = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        ".vac-field-control"
      )
    );
    controls.forEach((el) => el.setAttribute("aria-invalid", "false"));

    const onBlur = (e: Event) => {
      const target = e.target;
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement
        ) ||
        !target.classList.contains("vac-field-control")
      ) {
        return;
      }

      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasBlurred = true;
        dirtyState.set(target, state);
        if (state.hasInteracted) {
          const valid = target.validity.valid;
          target.classList.toggle("user-invalid-fallback", !valid);
          target.classList.toggle("user-valid-fallback", valid);
        }
      }
      syncControl(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement
        ) ||
        !target.classList.contains("vac-field-control")
      ) {
        return;
      }

      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(target, state);
        if (state.hasBlurred) {
          const valid = target.validity.valid;
          target.classList.toggle("user-invalid-fallback", !valid);
          target.classList.toggle("user-valid-fallback", valid);
        }
      }
      syncControl(target, false);
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement
        ) ||
        !target.classList.contains("vac-field-control")
      ) {
        return;
      }
      if (!supportsUserInvalid) {
        dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
        target.classList.add("user-invalid-fallback");
        target.classList.remove("user-valid-fallback");
      }
      announced.add(target);
      syncControl(target, false);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onInput);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      if (announceTimerRef.current) window.clearTimeout(announceTimerRef.current);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onInput);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, [submittedReceipt]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    setSubmitError(null);

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >(":invalid");
      firstInvalid?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            error?: string;
            storage?: string;
            inquiry?: { id?: string; createdAt?: string };
          }
        | null;

      if (!response.ok || !payload?.ok) {
        setSubmitError(
          payload?.error ||
            "Unable to save your inquiry right now. Please use the direct email link below."
        );
        return;
      }

      setSubmittedReceipt({
        id: payload.inquiry?.id || "recorded",
        createdAt: payload.inquiry?.createdAt || new Date().toISOString(),
        storage: payload.storage || "database",
        data: { ...formData },
      });
    } catch {
      setSubmitError(
        "Network error while contacting the server. Please try again or email us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_DATA);
    setSubmitError(null);
    setSubmittedReceipt(null);
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="bg-[var(--surface-alt)] border-t border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Contact Information */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[var(--accent-eyebrow)]">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.15] text-[var(--ink-primary)]">
              {t.contact.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              {t.contact.subtitle}
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3.5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4">
                <span className="w-9 h-9 rounded-lg bg-[var(--accent-badge-bg)] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-eyebrow)] font-semibold">
                    {t.contact.cards.location}
                  </p>
                  <p className="text-sm font-bold text-[var(--ink-primary)] mt-0.5">
                    {t.contact.cards.locationValue}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4">
                <span className="w-9 h-9 rounded-lg bg-[var(--accent-badge-bg)] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-eyebrow)] font-semibold">
                    {t.contact.cards.email}
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-bold text-[var(--accent-link)] hover:underline underline-offset-4 mt-0.5 inline-block break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4">
                <span className="w-9 h-9 rounded-lg bg-[var(--accent-badge-bg)] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-eyebrow)] font-semibold">
                    {t.contact.cards.phone}
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="text-sm font-bold text-[var(--accent-link)] hover:underline underline-offset-4 mt-0.5 inline-block"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4">
                <span className="w-9 h-9 rounded-lg bg-[var(--accent-badge-bg)] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <GitHubIcon className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-eyebrow)] font-semibold">
                    {t.contact.cards.github}
                  </p>
                  <a
                    href={COMPANY_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[var(--accent-link)] hover:underline underline-offset-4 mt-0.5"
                  >
                    {COMPANY_INFO.githubHandle}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4">
                <span className="w-9 h-9 rounded-lg bg-[var(--accent-badge-bg)] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-eyebrow)] font-semibold">
                    {t.contact.cards.website}
                  </p>
                  <a
                    href={COMPANY_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[var(--accent-link)] hover:underline underline-offset-4 mt-0.5 break-all"
                  >
                    {COMPANY_INFO.websiteLabel}
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[12px] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 shadow-xs">
              {submittedReceipt ? (
                <div role="status" className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#26E6D9]/15 text-[var(--accent-eyebrow)] inline-flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-eyebrow)]">
                        {t.contact.receipt.eyebrow}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-[var(--ink-primary)]">
                        {t.contact.receipt.greeting} {submittedReceipt.data.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {t.contact.receipt.bodyBefore}{" "}
                        <strong className="font-semibold text-[var(--ink-primary)]">
                          {t.contact.projectTypeLabels[
                            submittedReceipt.data.projectType as (typeof PROJECT_TYPES)[number]
                          ] ?? submittedReceipt.data.projectType}
                        </strong>{" "}
                        {t.contact.receipt.bodyMiddle}{" "}
                        <span className="font-medium text-[var(--ink-primary)]">
                          {submittedReceipt.data.email}
                        </span>
                        {t.contact.receipt.bodyAfter}
                      </p>
                    </div>
                  </div>

                  <dl className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-alt)] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[var(--ink-secondary)]">
                        {t.contact.receipt.refIdLabel}
                      </dt>
                      <dd className="font-mono text-xs font-semibold text-[var(--ink-primary)] mt-0.5 break-all">
                        {submittedReceipt.id}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[var(--ink-secondary)]">
                        {t.contact.receipt.budgetLabel}
                      </dt>
                      <dd className="font-semibold text-[var(--ink-primary)] mt-0.5">
                        {t.contact.budgetLabels[
                          submittedReceipt.data.budgetTimeline as (typeof BUDGET_TIMELINES)[number]
                        ] ?? submittedReceipt.data.budgetTimeline}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref(submittedReceipt.data)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#26E6D9] hover:bg-[#17CFC3] text-[#051428] px-6 py-3 text-sm font-bold transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      {t.contact.receipt.sendCopyBtn}
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] hover:border-[var(--accent-link)] bg-[var(--surface-card)] text-[var(--ink-primary)] px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      {t.contact.receipt.resetBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  aria-labelledby="contact-form-heading"
                  aria-busy={isSubmitting}
                  className="space-y-6"
                >
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="inquiry-company-website">Company Website</label>
                    <input
                      id="inquiry-company-website"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.companyWebsite}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          companyWebsite: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div>
                    <h3
                      id="contact-form-heading"
                      className="text-xl font-bold tracking-[-0.015em] text-[var(--ink-primary)]"
                    >
                      {t.contact.formHeading}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      {t.contact.requiredNoteBefore}
                      <span aria-hidden="true">*</span>
                      <span className="visually-hidden">{t.contact.requiredNoteWord}</span>
                      {t.contact.requiredNoteAfter}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="inquiry-name"
                        className="text-sm font-semibold text-[var(--ink-primary)] mb-1"
                      >
                        {t.contact.fields.nameLabel}{" "}
                        <span aria-hidden="true" className="text-[var(--accent-link)]">*</span>
                      </label>
                      <span
                        id="inquiry-name-hint"
                        className="text-xs text-[var(--ink-secondary)] mb-1.5"
                      >
                        {t.contact.fields.nameHint}
                      </span>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        enterKeyHint="next"
                        aria-describedby="inquiry-name-hint"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        data-error="inquiry-name-error"
                        placeholder={t.contact.fields.namePlaceholder}
                        className="vac-field-control w-full rounded-lg border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 py-2.5 text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60 transition-colors"
                      />
                      <div
                        id="inquiry-name-error"
                        className="vac-error-msg items-center gap-1.5 text-xs font-medium text-[var(--ink-error)] mt-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.contact.fields.nameError}</span>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="inquiry-email"
                        className="text-sm font-semibold text-[var(--ink-primary)] mb-1"
                      >
                        {t.contact.fields.emailLabel}{" "}
                        <span aria-hidden="true" className="text-[var(--accent-link)]">*</span>
                      </label>
                      <span
                        id="inquiry-email-hint"
                        className="text-xs text-[var(--ink-secondary)] mb-1.5"
                      >
                        {t.contact.fields.emailHint}
                      </span>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        aria-describedby="inquiry-email-hint"
                        data-error="inquiry-email-error"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder={t.contact.fields.emailPlaceholder}
                        className="vac-field-control w-full rounded-lg border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 py-2.5 text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60 transition-colors"
                      />
                      <div
                        id="inquiry-email-error"
                        className="vac-error-msg items-center gap-1.5 text-xs font-medium text-[var(--ink-error)] mt-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.contact.fields.emailError}</span>
                      </div>
                    </div>
                  </div>

                  {/* Native Radio-Card Selection for Project Type */}
                  <fieldset className="space-y-2.5">
                    <legend className="text-sm font-semibold text-[var(--ink-primary)]">
                      {t.contact.fields.projectTypeLegend}
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {PROJECT_TYPES.map((type, idx) => {
                        const inputId = `project-type-${idx}`;
                        const isSelected = formData.projectType === type;
                        return (
                          <label
                            key={type}
                            htmlFor={inputId}
                            className={`flex items-center gap-3 rounded-lg border px-4 py-3 min-h-[48px] cursor-pointer transition-colors ${
                              isSelected
                                ? "border-[var(--accent-link)] bg-[var(--surface-radio-selected)] text-[var(--ink-primary)]"
                                : "border-[var(--border-input)]/75 bg-[var(--surface-input)] text-[var(--ink-secondary)] hover:border-[var(--accent-link)]"
                            }`}
                          >
                            <input
                              id={inputId}
                              type="radio"
                              name="projectType"
                              value={type}
                              checked={isSelected}
                              onChange={(e) =>
                                setFormData((prev) => ({
                                  ...prev,
                                  projectType: e.target.value,
                                }))
                              }
                              className="vac-radio-input h-4 w-4 shrink-0"
                            />
                            <span className="text-sm font-medium text-[var(--ink-primary)]">
                              {t.contact.projectTypeLabels[type]}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Budget / Timeline */}
                  <div className="flex flex-col">
                    <label
                      htmlFor="inquiry-timeline"
                      className="text-sm font-semibold text-[var(--ink-primary)] mb-1.5"
                    >
                      {t.contact.fields.budgetLabel}
                    </label>
                    <select
                      id="inquiry-timeline"
                      name="budgetTimeline"
                      value={formData.budgetTimeline}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          budgetTimeline: e.target.value,
                        }))
                      }
                      className="vac-field-control w-full rounded-lg border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 py-2.5 text-[var(--ink-primary)] transition-colors"
                    >
                      {BUDGET_TIMELINES.map((option) => (
                        <option key={option} value={option}>
                          {t.contact.budgetLabels[option]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project Details */}
                  <div className="flex flex-col">
                    <label
                      htmlFor="inquiry-details"
                      className="text-sm font-semibold text-[var(--ink-primary)] mb-1"
                    >
                      {t.contact.fields.detailsLabel}{" "}
                      <span aria-hidden="true" className="text-[var(--accent-link)]">*</span>
                    </label>
                    <span
                      id="inquiry-details-hint"
                      className="text-xs text-[var(--ink-secondary)] mb-1.5"
                    >
                      {t.contact.fields.detailsHint}
                    </span>
                    <textarea
                      id="inquiry-details"
                      name="details"
                      required
                      minLength={10}
                      rows={4}
                      aria-describedby="inquiry-details-hint"
                      data-error="inquiry-details-error"
                      value={formData.details}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, details: e.target.value }))
                      }
                      placeholder={t.contact.fields.detailsPlaceholder}
                      className="vac-field-control w-full rounded-lg border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 py-3 text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/60 transition-colors resize-y"
                    />
                    <div
                      id="inquiry-details-error"
                      className="vac-error-msg items-center gap-1.5 text-xs font-medium text-[var(--ink-error)] mt-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.contact.fields.detailsError}</span>
                    </div>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-[var(--ink-error)]/40 bg-[var(--surface-error)] px-4 py-3 text-sm text-[var(--ink-error)]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-medium">{submitError}</p>
                        <a
                          href={buildMailtoHref(formData)}
                          className="mt-1 inline-block font-semibold underline underline-offset-4"
                        >
                          {t.contact.sendDirectLink} {COMPANY_INFO.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Submit & Mailto Fallback */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#26E6D9] hover:bg-[#17CFC3] disabled:opacity-65 disabled:cursor-not-allowed text-[#051428] px-7 py-3.5 min-h-[48px] text-sm font-bold transition-colors cursor-pointer shadow-xs"
                    >
                      {isSubmitting ? t.contact.submittingBtn : t.contact.submitBtn}
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={buildMailtoHref(formData)}
                      className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[var(--accent-link)] hover:underline underline-offset-4 py-2"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      {t.contact.mailtoFallback}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
