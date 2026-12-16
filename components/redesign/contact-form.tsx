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
  msg("contactForm.unitedStates"),
  msg("contactForm.unitedKingdom"),
  msg("contactForm.germany"),
  msg("contactForm.france"),
  msg("contactForm.finland"),
  msg("contactForm.sweden"),
  msg("contactForm.norway"),
  msg("contactForm.denmark"),
  msg("contactForm.netherlands"),
  msg("contactForm.belgium"),
  msg("contactForm.spain"),
  msg("contactForm.italy"),
  msg("contactForm.canada"),
  msg("contactForm.australia"),
  msg("contactForm.other"),
];

const hearAboutUs = [
  msg("contactForm.googleSearch"),
  msg("contactForm.linkedin"),
  msg("contactForm.twitterX"),
  msg("contactForm.referral"),
  msg("contactForm.blogArticle"),
  msg("contactForm.conferenceEvent"),
  msg("contactForm.other"),
];

// The options are sent in English; only what is shown is translated.
const steps = [msg("common.company"), msg("common.contact"), msg("contactForm.details")];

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
        title: t("contactForm.messageSent"),
        description: t("contactForm.wellGetBackToYou"),
      });
    } catch {
      toast({
        title: t("contactForm.somethingWentWrong"),
        description: t("contactForm.pleaseTryAgainOrEmail"),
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
        <h2 className="mt-6 font-heading text-2xl">{t("contactForm.thanksForReachingOut")}</h2>
        <p className="mt-2 text-[color:var(--ov-muted)]">{t("contactForm.wellGetBackToYou")}</p>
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
                {t("contactForm.companyEmail")}
                <Required />
              </label>
              <input
                type="email"
                id="email"
                autoComplete="email"
                value={formData.email}
                onChange={(e) => update("email", e.target.value)}
                className={field}
                placeholder={t("contactForm.youCompanyCom")}
              />
            </div>
            <div>
              <label htmlFor="website" className={label}>
                {t("contactForm.companyWebsite")}
                <Required />
              </label>
              <input
                type="url"
                id="website"
                autoComplete="url"
                value={formData.website}
                onChange={(e) => update("website", e.target.value)}
                className={field}
                placeholder={t("contactForm.httpsCompanyCom")}
              />
            </div>
            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!canProceed1}
              className={`${btnPrimary} w-full`}
            >
              {t("contactForm.continue")}
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className={label}>
                  {t("contactForm.firstName")}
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
                  {t("contactForm.lastName")}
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
                {t("contactForm.country")}
                <Required />
              </label>
              <select
                id="country"
                value={formData.country}
                onChange={(e) => update("country", e.target.value)}
                className={field}
              >
                <option value="">{t("contactForm.selectCountry")}</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {t(c)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="phone" className={label}>
                {rich(t("contactForm.phoneNumberOptional"), {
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
                {t("contactForm.back")}
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={!canProceed2}
                className={`${btnPrimary} flex-1`}
              >
                {t("contactForm.continue")}
                <ArrowRight aria-hidden className="size-4" />
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <label htmlFor="useCase" className={label}>
                {t("contactForm.useCase")}
                <Required />
              </label>
              <input
                type="text"
                id="useCase"
                value={formData.useCase}
                onChange={(e) => update("useCase", e.target.value)}
                className={field}
                placeholder={t("contactForm.customerServiceAppointmentBooking")}
              />
            </div>
            <div>
              <label htmlFor="message" className={label}>
                {t("contactForm.howCanWeHelp")}
                <Required />
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) => update("message", e.target.value)}
                className={`${field} h-auto resize-none py-3`}
                placeholder={t("contactForm.yourProjectExpectedCallVolume")}
              />
            </div>
            <div>
              <label htmlFor="hearAboutUs" className={label}>
                {t("contactForm.howDidYouHearAbout")}
                <Required />
              </label>
              <select
                id="hearAboutUs"
                value={formData.hearAboutUs}
                onChange={(e) => update("hearAboutUs", e.target.value)}
                className={field}
              >
                <option value="">{t("contactForm.selectAnOption")}</option>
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
                {t("contactForm.back")}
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
                    {t("contactForm.sending")}
                  </>
                ) : (
                  <>
                    {t("common.send")}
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
