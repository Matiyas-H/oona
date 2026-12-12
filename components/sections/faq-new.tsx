"use client";

import { useState, useEffect } from "react";
import { Plus, Minus } from "lucide-react";

import { faqData } from "@/config/faq";

// Re-exported for the components that already import it from here.
export { faqData };

const FAQNew = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  // Listen for voice control events to open FAQ items
  useEffect(() => {
    const handleOpenFaq = (event: CustomEvent<{ faqId: string }>) => {
      const { faqId } = event.detail;
      setOpenId(faqId);
      // Scroll to FAQ section
      const faqSection = document.getElementById("faq");
      if (faqSection) {
        faqSection.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("openFaqItem", handleOpenFaq as EventListener);
    return () => {
      window.removeEventListener("openFaqItem", handleOpenFaq as EventListener);
    };
  }, []);

  return (
    <section id="faq" className="bg-[#FAFAF9] py-24 md:py-32">
      <div className="container max-w-3xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="text-xs font-medium tracking-wide text-[#1a1a1a]/40">
            FAQ
          </span>
          <h2 className="mt-4 font-heading text-3xl text-[#1a1a1a] md:text-4xl">
            Common questions
          </h2>
        </div>

        {/* FAQ items */}
        <div className="space-y-0">
          {faqData.map((item, index) => (
            <div
              key={item.id}
              className={`border-t border-[#1a1a1a]/10 ${index === faqData.length - 1 ? "border-b" : ""}`}
            >
              <button
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                aria-expanded={openId === item.id}
                aria-controls={`faq-answer-${item.id}`}
                className="flex w-full items-start justify-between gap-4 py-6 text-left transition-colors hover:text-[#2D5A27]"
              >
                <span className="font-heading text-lg text-[#1a1a1a]">
                  {item.question}
                </span>
                <span className="mt-1 shrink-0 text-[#1a1a1a]/40">
                  {openId === item.id ? (
                    <Minus className="size-4" />
                  ) : (
                    <Plus className="size-4" />
                  )}
                </span>
              </button>

              {/* Every answer is in the HTML, closed ones collapsed with CSS.
                  They used to be added only when opened, so search engines
                  never saw them and the FAQ structured data had nothing
                  visible to match. */}
              <div
                id={`faq-answer-${item.id}`}
                aria-hidden={openId !== item.id}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ${
                  openId === item.id ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pr-12 text-[#1a1a1a]/60">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-[#1a1a1a]/50">
            Have a different question?{" "}
            <a
              href="/contact"
              className="text-[#1a1a1a] underline underline-offset-4 transition-colors hover:text-[#2D5A27]"
            >
              Get in touch
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export { FAQNew };
