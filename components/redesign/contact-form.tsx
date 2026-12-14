"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, Send } from "lucide-react";

import { useToast } from "@/components/ui/use-toast";
import { msg, rich } from "@/lib/i18n/core";
import { useI18n } from "@/lib/i18n/client";

import { btnPrimary, btnSecondary } from "./buttons";

// The contact form, in three short steps. What it sends and where (POST
// /api/contact), and the Google Ads conversion on a sent form, are the same
// as the form it replaced.

const countries = [
  msg("United States"),
  msg("United Kingdom"),
  msg("Germany"),
  msg("France"),
  msg("Finland"),
  msg("Sweden"),
  msg("Norway"),
  msg("Denmark"),
  msg("Netherlands"),
  msg("Belgium"),
  msg("Spain"),
  msg("Italy"),
  msg("Canada"),
  msg("Australia"),
  msg("Other"),
];

const hearAboutUs = [
  msg("Google Search"),
  msg("LinkedIn"),
  msg("Twitter/X"),
  msg("Referral"),
  msg("Blog/Article"),
  msg("Conference/Event"),
  msg("Other"),
];

// The options are sent in English; only what is shown is translated.
const steps = [msg("Company"), msg("Contact"), msg("Details")];

const label = "mb-2 block text-[14px] font-medium";
const field =
  "h-12 w-full rounded-[2px] border border-[color:var(--ov-line)] bg-[color:var(--ov-field)] px-4 text-[15px] text-[color:var(--ov-text)] placeholder:text-[color:var(--ov-muted)] focus:border-[color:var(--ov-line-stronger)] focus:outline-none";
const optional = "font-normal text-[color:var(--ov-muted)]";

function Required() {
  return (
    <span aria-hidden className="text-[color:var(--ov-muted)]">
      {" "}
      *
    </span>
  );
}

export function ContactForm() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const { t } = useI18n();

  const [formData, setFormData] = useState({
    email: "",
    website: "",
    firstName: "",
    lastName: "",
    country: "",
    phone: "",
    useCase: "",
    message: "",
    hearAboutUs: "",
  });

  const update = (name: keyof typeof formData, value: string) =>
    setFormData((prev) => ({ ...prev, [name]: value }));

  const canProceed1 = formData.email && formData.website;
  const canProceed2 = formData.firstName && formData.lastName && formData.country;
  const canSubmit = formData.useCase && formData.message && formData.hearAboutUs;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Failed to send");

      setSubmitted(true);
      // Google Ads: a sent form is a conversion. gtag is set up on this page
      // (components/google-tag.tsx), under the visitor's consent.
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      gtag?.("event", "conversion", {
        send_to: "AW-18627625486/q08dCKyixskdEI6ErLJF",
      });
      toast({
        title: t("Message sent"),
        description: t("We'll get back to you within 24 hours."),
      });
    } catch {
      toast({
        title: t("Something went wrong"),
        description: t("Please try again or email us directly."),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[2px] border border-[color:var(--ov-line)] bg-[color:var(--ov-ground)] p-8 md:p-10">
        <span className="grid size-10 place-items-center rounded-[2px] border border-[color:var(--ov-line)] bg-[color:var(--ov-field)]">
          <Check aria-hidden className="size-5" />
        </span>
        <h2 className="mt-6 font-heading text-2xl">{t("Thanks for reaching out.")}</h2>
        <p className="mt-2 text-[color:var(--ov-muted)]">{t("We'll get back to you within 24 hours.")}</p>
      </div>
    );
  }

  return (
    <div className="rounded-[2px] border border-[color:var(--ov-line)] bg-[color:var(--ov-ground)]">
      <ol className="grid grid-cols-3 border-b border-[color:var(--ov-line)]">
        {steps.map((title, i) => {
          const n = i + 1;
          const state = n < step ? "done" : n === step ? "current" : "next";
          return (
            <li
              key={title}
              aria-current={state === "current" ? "step" : undefined}
              className={`flex items-center gap-2 p-4 md:px-6 ${
                i > 0 ? "border-l border-[color:var(--ov-line)]" : ""
              } ${state === "next" ? "text-[color:var(--ov-muted)]" : ""}`}
            >
              <span className="font-mono text-[11px]">{String(n).padStart(2, "0")}</span>
              <span className="text-[13px] md:text-[14px]">{t(title)}</span>
              {state === "done" && <Check aria-hidden className="ml-auto size-3.5" />}
            </li>
          );
        })}
      </ol>

      <div className="space-y-6 p-5 md:p-8">
        {step === 1 && (
          <>
            <div>
              <label htmlFor="email" className={label}>
                {t("Company email")}
                <Required />
              </label>
              <input
                type="email"
                id="email"
                autoComplete="email"
                value={formData.email}
                onChange={(e) => update("email", e.target.value)}
                className={field}
                placeholder={t("you@company.com")}
              />
            </div>
            <div>
              <label htmlFor="website" className={label}>
                {t("Company website")}
                <Required />
              </label>
              <input
                type="url"
                id="website"
                autoComplete="url"
                value={formData.website}
                onChange={(e) => update("website", e.target.value)}
                className={field}
                placeholder={t("https://company.com")}
              />
            </div>
            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!canProceed1}
              className={`${btnPrimary} w-full`}
            >
              {t("Continue")}
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className={label}>
                  {t("First name")}
                  <Required />
                </label>
                <input
                  type="text"
                  id="firstName"
                  autoComplete="given-name"
                  value={formData.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="lastName" className={label}>
                  {t("Last name")}
                  <Required />
                </label>
                <input
                  type="text"
                  id="lastName"
                  autoComplete="family-name"
                  value={formData.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  className={field}
                />
              </div>
            </div>
            <div>
              <label htmlFor="country" className={label}>
                {t("Country")}
                <Required />
              </label>
              <select
                id="country"
                value={formData.country}
                onChange={(e) => update("country", e.target.value)}
                className={field}
              >
                <option value="">{t("Select country")}</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {t(c)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="phone" className={label}>
                {rich(t("Phone number <optional>(optional)</optional>"), {
                  optional: (chunk) => <span className={optional}>{chunk}</span>,
                })}
              </label>
              <input
                type="tel"
                id="phone"
                autoComplete="tel"
                value={formData.phone}
                onChange={(e) => update("phone", e.target.value)}
                className={field}
                placeholder="+358 40 000 0000"
              />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(1)} className={`${btnSecondary} flex-1`}>
                <ArrowLeft aria-hidden className="size-4" />
                {t("Back")}
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={!canProceed2}
                className={`${btnPrimary} flex-1`}
              >
                {t("Continue")}
                <ArrowRight aria-hidden className="size-4" />
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <label htmlFor="useCase" className={label}>
                {t("Use case")}
                <Required />
              </label>
              <input
                type="text"
                id="useCase"
                value={formData.useCase}
                onChange={(e) => update("useCase", e.target.value)}
                className={field}
                placeholder={t("Customer service, appointment booking…")}
              />
            </div>
            <div>
              <label htmlFor="message" className={label}>
                {t("How can we help?")}
                <Required />
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) => update("message", e.target.value)}
                className={`${field} h-auto resize-none py-3`}
                placeholder={t("Your project, expected call volume, or any questions")}
              />
            </div>
            <div>
              <label htmlFor="hearAboutUs" className={label}>
                {t("How did you hear about us?")}
                <Required />
              </label>
              <select
                id="hearAboutUs"
                value={formData.hearAboutUs}
                onChange={(e) => update("hearAboutUs", e.target.value)}
                className={field}
              >
                <option value="">{t("Select an option")}</option>
                {hearAboutUs.map((o) => (
                  <option key={o} value={o}>
                    {t(o)}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(2)} className={`${btnSecondary} flex-1`}>
                <ArrowLeft aria-hidden className="size-4" />
                {t("Back")}
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canSubmit || isSubmitting}
                className={`${btnPrimary} flex-1`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 aria-hidden className="size-4 animate-spin" />
                    {t("Sending")}
                  </>
                ) : (
                  <>
                    {t("Send")}
                    <Send aria-hidden className="size-4" />
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
