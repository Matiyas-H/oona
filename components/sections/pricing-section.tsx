"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight, Infinity } from "lucide-react";

import { plans } from "@/config/plans";

// Re-exported for the components that already import it from here.
export { plans };

type BillingPeriod = "monthly" | "yearly";

const formatNumber = (num: number | string): string => {
  if (typeof num === "string") return num;
  return num.toLocaleString("en-US");
};

// The section is the page's main heading on /pricing and one section among
// many on the homepage, so the page says which.
const PricingSection = ({ headingAs: Heading = "h2" }: { headingAs?: "h1" | "h2" }) => {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");

  return (
    <section id="pricing" className="bg-[#FAFAF9] py-24 md:py-32">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium tracking-wide text-[#1a1a1a]/40">
            PRICING
          </span>
          <Heading className="mt-4 font-heading text-3xl text-[#1a1a1a] md:text-4xl lg:text-5xl">
            Simple, transparent pricing
          </Heading>
          <p className="mt-4 text-[#1a1a1a]/60 md:text-lg">
            Start free, scale as you grow. All plans include the same API and features.
          </p>
        </div>

        {/* Billing toggle */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              billingPeriod === "monthly"
                ? "bg-[#1a1a1a] text-white"
                : "text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod("yearly")}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors ${
              billingPeriod === "yearly"
                ? "bg-[#1a1a1a] text-white"
                : "text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
            }`}
          >
            Yearly
            <span className="bg-[#2D5A27]/10 px-2 py-0.5 text-xs text-[#2D5A27]">
              Save 17%
            </span>
          </button>
        </div>

        {/* Pricing table - Desktop */}
        <div className="mt-12 hidden overflow-x-auto lg:block">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-[#1a1a1a]/10">
                <th className="px-4 py-4 text-left text-xs font-medium tracking-wide text-[#1a1a1a]/40">
                  PLAN
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium tracking-wide text-[#1a1a1a]/40">
                  PRICE
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium tracking-wide text-[#1a1a1a]/40">
                  CREDITS/MO
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium tracking-wide text-[#1a1a1a]/40">
                  VOICE MIN
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium tracking-wide text-[#1a1a1a]/40">
                  STT MIN
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium tracking-wide text-[#1a1a1a]/40">
                  AGENTS
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium tracking-wide text-[#1a1a1a]/40">
                  CONCURRENCY
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium tracking-wide text-[#1a1a1a]/40">
                  ROLLOVER
                </th>
                <th className="px-4 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr
                  key={plan.name}
                  className={`border-b border-[#1a1a1a]/10 transition-colors hover:bg-white/50 ${
                    plan.highlighted ? "bg-[#2D5A27]/[0.03]" : ""
                  }`}
                >
                  <td className="px-4 py-5">
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-lg text-[#1a1a1a]">
                        {plan.name}
                      </span>
                      {plan.highlighted && (
                        <span className="bg-[#2D5A27]/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#2D5A27]">
                          POPULAR
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-xs text-[#1a1a1a]/50">
                      {plan.description}
                    </div>
                  </td>
                  <td className="px-4 py-5">
                    {typeof plan.monthly === "number" ? (
                      <div>
                        <span className="font-heading text-2xl text-[#1a1a1a]">
                          ${billingPeriod === "monthly" ? plan.monthly : plan.yearly}
                        </span>
                        <span className="text-sm text-[#1a1a1a]/50">
                          /{billingPeriod === "monthly" ? "mo" : "yr"}
                        </span>
                      </div>
                    ) : (
                      <span className="font-heading text-lg text-[#1a1a1a]">
                        Custom
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#1a1a1a]/70">
                    {formatNumber(plan.credits)}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#1a1a1a]/70">
                    {formatNumber(plan.voiceMinutes)}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#1a1a1a]/70">
                    {formatNumber(plan.sttMinutes)}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#1a1a1a]/70">
                    {plan.agents === "unlimited" ? (
                      <Infinity className="size-4 text-[#2D5A27]" />
                    ) : (
                      plan.agents
                    )}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#1a1a1a]/70">
                    {plan.concurrency}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#1a1a1a]/70">
                    {plan.rollover || "—"}
                  </td>
                  <td className="px-4 py-5">
                    <Link
                      href={plan.href}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all ${
                        plan.highlighted
                          ? "bg-[#2D5A27] text-white hover:bg-[#2D5A27]/90"
                          : "border border-[#1a1a1a]/20 text-[#1a1a1a] hover:border-[#1a1a1a]/40"
                      }`}
                    >
                      {plan.cta}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pricing cards - Mobile */}
        <div className="mt-12 grid gap-4 lg:hidden">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`border p-6 ${
                plan.highlighted
                  ? "border-[#2D5A27]/30 bg-[#2D5A27]/[0.03]"
                  : "border-[#1a1a1a]/10 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-xl text-[#1a1a1a]">
                      {plan.name}
                    </span>
                    {plan.highlighted && (
                      <span className="bg-[#2D5A27]/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#2D5A27]">
                        POPULAR
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-sm text-[#1a1a1a]/50">
                    {plan.description}
                  </div>
                </div>
                {typeof plan.monthly === "number" ? (
                  <div className="text-right">
                    <span className="font-heading text-2xl text-[#1a1a1a]">
                      ${billingPeriod === "monthly" ? plan.monthly : plan.yearly}
                    </span>
                    <span className="text-sm text-[#1a1a1a]/50">
                      /{billingPeriod === "monthly" ? "mo" : "yr"}
                    </span>
                  </div>
                ) : (
                  <span className="font-heading text-xl text-[#1a1a1a]">
                    Custom
                  </span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-[#1a1a1a]/40">Credits</span>
                  <div className="text-[#1a1a1a]">{formatNumber(plan.credits)}</div>
                </div>
                <div>
                  <span className="text-[#1a1a1a]/40">Voice min</span>
                  <div className="text-[#1a1a1a]">{formatNumber(plan.voiceMinutes)}</div>
                </div>
                <div>
                  <span className="text-[#1a1a1a]/40">STT min</span>
                  <div className="text-[#1a1a1a]">{formatNumber(plan.sttMinutes)}</div>
                </div>
                <div>
                  <span className="text-[#1a1a1a]/40">Agents</span>
                  <div className="flex items-center text-[#1a1a1a]">
                    {plan.agents === "unlimited" ? (
                      <Infinity className="size-4 text-[#2D5A27]" />
                    ) : (
                      plan.agents
                    )}
                  </div>
                </div>
                <div>
                  <span className="text-[#1a1a1a]/40">Concurrency</span>
                  <div className="text-[#1a1a1a]">{plan.concurrency}</div>
                </div>
                <div>
                  <span className="text-[#1a1a1a]/40">Rollover</span>
                  <div className="text-[#1a1a1a]">{plan.rollover || "—"}</div>
                </div>
              </div>

              <Link
                href={plan.href}
                className={`mt-4 flex w-full items-center justify-center gap-2 py-3 text-sm font-medium transition-all ${
                  plan.highlighted
                    ? "bg-[#2D5A27] text-white hover:bg-[#2D5A27]/90"
                    : "border border-[#1a1a1a]/20 text-[#1a1a1a] hover:border-[#1a1a1a]/40"
                }`}
              >
                {plan.cta}
                <ArrowRight className="size-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-[#1a1a1a]/50">
            All plans include EU data residency, API access, and documentation.{" "}
            <Link
              href="/contact"
              className="text-[#1a1a1a] underline underline-offset-4 hover:text-[#2D5A27]"
            >
              Contact us
            </Link>{" "}
            for volume discounts.
          </p>
        </div>
      </div>
    </section>
  );
};

export { PricingSection };
