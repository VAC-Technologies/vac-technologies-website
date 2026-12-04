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
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const announceTimerRef = useRef<number | null>(null);

  const [formData, setFormData] = useState<InquiryData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<SubmittedReceipt | null>(null);

  // Sync aria-invalid & aria-describedby with post-interaction validation (:user-invalid + fallback)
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
      className="bg-[#F4F7FA] border-t border-[#DCE4EE] py-20 sm:py-24"
    >
      {/* Centralized polite live region for screen-reader validation announcements */}
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Contact Information */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#0C7A75]">
              Contact &amp; Inquiries
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#0F172A]">
              Build your next product with VAC Technologies
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Share your product goals, timeline, and technical scope. We
              respond with clear next steps and an architecture-first scoping
              call.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3.5 rounded-[12px] border border-[#DCE4EE] bg-white p-4">
                <span className="w-9 h-9 rounded-lg bg-[#051428] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#0C7A75] font-semibold">
                    Location
                  </p>
                  <p className="text-sm font-bold text-[#0F172A] mt-0.5">
                    {COMPANY_INFO.location}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-[12px] border border-[#DCE4EE] bg-white p-4">
                <span className="w-9 h-9 rounded-lg bg-[#051428] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#0C7A75] font-semibold">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-bold text-[#1249A8] hover:underline underline-offset-4 mt-0.5 inline-block break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-[12px] border border-[#DCE4EE] bg-white p-4">
                <span className="w-9 h-9 rounded-lg bg-[#051428] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#0C7A75] font-semibold">
                    Phone / Call
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="text-sm font-bold text-[#1249A8] hover:underline underline-offset-4 mt-0.5 inline-block"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-[12px] border border-[#DCE4EE] bg-white p-4">
                <span className="w-9 h-9 rounded-lg bg-[#051428] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <GitHubIcon className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#0C7A75] font-semibold">
                    Open Source &amp; Code
                  </p>
                  <a
                    href={COMPANY_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#1249A8] hover:underline underline-offset-4 mt-0.5"
                  >
                    {COMPANY_INFO.githubHandle}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-[12px] border border-[#DCE4EE] bg-white p-4">
                <span className="w-9 h-9 rounded-lg bg-[#051428] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#0C7A75] font-semibold">
                    Official Website
                  </p>
                  <a
                    href={COMPANY_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#1249A8] hover:underline underline-offset-4 mt-0.5 break-all"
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
            <div className="rounded-[12px] border border-[#DCE4EE] bg-white p-6 sm:p-8 shadow-xs">
              {submittedReceipt ? (
                <div role="status" className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#0C7A75]/12 text-[#0C7A75] inline-flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0C7A75]">
                        Inquiry Saved
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-[#0F172A]">
                        Thank you, {submittedReceipt.data.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        Your project inquiry for{" "}
                        <strong className="font-semibold text-[#0F172A]">
                          {submittedReceipt.data.projectType}
                        </strong>{" "}
                        has been saved to our database. Our team will review
                        your scope and respond at{" "}
                        <span className="font-medium text-[#0F172A]">
                          {submittedReceipt.data.email}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <dl className="rounded-lg border border-[#DCE4EE] bg-[#F4F7FA] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#475569]">
                        Reference ID
                      </dt>
                      <dd className="font-mono text-xs font-semibold text-[#0F172A] mt-0.5 break-all">
                        {submittedReceipt.id}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#475569]">
                        Budget / Timeline
                      </dt>
                      <dd className="font-semibold text-[#0F172A] mt-0.5">
                        {submittedReceipt.data.budgetTimeline}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref(submittedReceipt.data)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#26E6D9] hover:bg-[#17CFC3] text-[#051428] px-6 py-3 text-sm font-bold transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Send Copy via Email App
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-full border border-[#DCE4EE] hover:border-[#1249A8] bg-white text-[#0F172A] px-5 py-3 text-sm font-semibold transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      Submit Another Inquiry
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
                  {/* Spam-protection honeypot hidden from users and screen readers */}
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
                      className="text-xl font-bold tracking-[-0.015em] text-[#0F172A]"
                    >
                      Project Inquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#475569]">
                      Fields marked with <span aria-hidden="true">*</span>
                      <span className="visually-hidden">an asterisk</span> are
                      required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="inquiry-name"
                        className="text-sm font-semibold text-[#0F172A] mb-1"
                      >
                        Name <span aria-hidden="true" className="text-[#1249A8]">*</span>
                      </label>
                      <span
                        id="inquiry-name-hint"
                        className="text-xs text-[#475569] mb-1.5"
                      >
                        Full name or primary contact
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
                        placeholder="Aarav Sharma"
                        className="vac-field-control w-full rounded-lg border border-[#64748B] bg-white px-3.5 py-2.5 text-[#0F172A] placeholder:text-[#64748B]/75 transition-colors"
                      />
                      <div
                        id="inquiry-name-error"
                        className="vac-error-msg items-center gap-1.5 text-xs font-medium text-[#B91C1C] mt-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Enter your name (at least 2 characters).</span>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="inquiry-email"
                        className="text-sm font-semibold text-[#0F172A] mb-1"
                      >
                        Email <span aria-hidden="true" className="text-[#1249A8]">*</span>
                      </label>
                      <span
                        id="inquiry-email-hint"
                        className="text-xs text-[#475569] mb-1.5"
                      >
                        Format: you@company.com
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
                        placeholder="you@company.com"
                        className="vac-field-control w-full rounded-lg border border-[#64748B] bg-white px-3.5 py-2.5 text-[#0F172A] placeholder:text-[#64748B]/75 transition-colors"
                      />
                      <div
                        id="inquiry-email-error"
                        className="vac-error-msg items-center gap-1.5 text-xs font-medium text-[#B91C1C] mt-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Enter a valid email like you@company.com.</span>
                      </div>
                    </div>
                  </div>

                  {/* Native Radio-Card Selection for Project Type (4 options -> native radio per forms guide) */}
                  <fieldset className="space-y-2.5">
                    <legend className="text-sm font-semibold text-[#0F172A]">
                      Project Type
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
                                ? "border-[#1249A8] bg-[#1249A8]/5 text-[#0F172A]"
                                : "border-[#64748B]/70 bg-white text-[#475569] hover:border-[#1249A8]"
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
                              className="vac-radio-input h-4 w-4 accent-[#1249A8] shrink-0"
                            />
                            <span className="text-sm font-medium text-[#0F172A]">
                              {type}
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
                      className="text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Budget / Timeline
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
                      className="vac-field-control w-full rounded-lg border border-[#64748B] bg-white px-3.5 py-2.5 text-[#0F172A] transition-colors"
                    >
                      {BUDGET_TIMELINES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project Details */}
                  <div className="flex flex-col">
                    <label
                      htmlFor="inquiry-details"
                      className="text-sm font-semibold text-[#0F172A] mb-1"
                    >
                      Project Details <span aria-hidden="true" className="text-[#1249A8]">*</span>
                    </label>
                    <span
                      id="inquiry-details-hint"
                      className="text-xs text-[#475569] mb-1.5"
                    >
                      Briefly describe your product goals, target platforms, or workflow needs (min 10 characters).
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
                      placeholder="We are looking to build a cross-platform mobile app and FastAPI backend..."
                      className="vac-field-control w-full rounded-lg border border-[#64748B] bg-white px-3.5 py-3 text-[#0F172A] placeholder:text-[#64748B]/75 transition-colors resize-y"
                    />
                    <div
                      id="inquiry-details-error"
                      className="vac-error-msg items-center gap-1.5 text-xs font-medium text-[#B91C1C] mt-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: Please share at least 10 characters about your project.</span>
                    </div>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-[#B91C1C]/35 bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-medium">{submitError}</p>
                        <a
                          href={buildMailtoHref(formData)}
                          className="mt-1 inline-block font-semibold underline underline-offset-4"
                        >
                          Send directly to {COMPANY_INFO.email}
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
                      {isSubmitting ? "Saving Inquiry..." : "Send Project Inquiry"}
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={buildMailtoHref(formData)}
                      className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#1249A8] hover:underline underline-offset-4 py-2"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Or email directly via mailto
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
