import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ContactForm } from "@/components/redesign/contact-form";
import { frame } from "@/components/redesign/frame";
import { msg, rich } from "@/lib/i18n/core";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return pageMetadata({
    path: "/contact",
    title: "Contact Sales",
    description:
      "Talk to the Omnia Voice team about voice AI agents for your phone lines, volume pricing, custom integrations or self-hosting. We reply within 24 hours.",
  });
}

const topics = [
  msg("Volume pricing"),
  msg("Custom integrations"),
  msg("Self-hosting and data residency"),
  msg("A partner to build it with you"),
];

const textLink =
  "inline-flex items-center gap-1 border-b border-[color:var(--ov-line-strong)] pb-0.5 transition-colors hover:border-[color:var(--ov-text)]";

export default async function ContactPage() {
  const { t } = await getI18n();
  return (
    <section id="contact-sales" className="border-b border-[color:var(--ov-line)]">
      <div className={`${frame} grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        <div className="border-[color:var(--ov-line)] px-5 py-16 max-lg:border-b md:px-10 lg:border-r lg:py-24">
          <p className="mb-5 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ov-muted)] md:block">
            {t("Contact")}
          </p>
          <h1 className="font-heading text-[2.5rem] leading-[1.05] md:text-[4rem]">{t("Talk to sales.")}</h1>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-[color:var(--ov-muted)]">
            {t("Tell us about your project and we'll get back to you within 24 hours.")}
          </p>

          <ul className="mt-10 divide-y divide-[color:var(--ov-line)] border-y border-[color:var(--ov-line)]">
            {topics.map((topic) => (
              <li key={topic} className="py-3 text-[15px]">
                {t(topic)}
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-3 text-[15px] text-[color:var(--ov-muted)]">
            <p>
              {rich(t("Or email <email>sales@omnia-voice.com</email>"), {
                email: (chunk) => (
                  <a href="mailto:sales@omnia-voice.com" className={`${textLink} text-[color:var(--ov-text)]`}>
                    {chunk}
                  </a>
                ),
              })}
            </p>
            <p>
              {rich(t("Rather build it yourself? <link>Start free</link>"), {
                link: (chunk) => (
                  <Link
                    href="https://dashboard.omnia-voice.com/register"
                    className={`${textLink} text-[color:var(--ov-text)]`}
                  >
                    {chunk}
                    <ArrowUpRight aria-hidden className="size-3.5" />
                  </Link>
                ),
              })}
            </p>
          </div>
        </div>

        <div className="px-5 py-10 md:px-10 lg:py-24">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
