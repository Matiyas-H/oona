import Link from "next/link";

import { clientLogos } from "./logos";
import { btnPrimary, btnSecondary, REGISTER } from "./home";

// The promise, set large and centred, as on mistral.ai. "Build with MCP" jumps
// to the build-in-your-editor section; the logos are clients it works with.
export function Hero() {
  return (
    <section id="hero" className="border-b border-[color:var(--ov-line)]">
      <div className="mx-auto max-w-screen-xl border-x border-[color:var(--ov-line)] px-5 py-24 text-center md:px-10 md:py-40">
        <h1 className="mx-auto max-w-[22ch] font-heading text-[2.3rem] leading-[1.06] [text-wrap:balance] sm:text-[3.5rem] md:text-[5.5rem]">
          Voice AI for customer experience at scale.
        </h1>
        <p className="mx-auto mt-8 max-w-[56ch] text-lg leading-relaxed text-[color:var(--ov-muted)]">
          Build, test and deploy AI voice agents for customer service, sales and business operations.
          {/* Second sentence on tablet and up only: on a phone the first says enough. */}
          <span className="hidden sm:inline">
            {" "}
            Connect your existing systems, choose your AI models and deploy on your own terms.
          </span>
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={REGISTER} className={btnPrimary}>
            Get started for free
          </Link>
          <a
            href="#code"
            className="inline-flex h-11 items-stretch justify-center overflow-hidden rounded-[2px] border border-[color:var(--ov-line-strong)] bg-[color:var(--ov-field)] text-[color:var(--ov-text)] transition-colors hover:border-[color:var(--ov-line-stronger)]"
          >
            <span className="flex items-center px-5 font-mono text-[12px] uppercase tracking-[0.08em]">Build with MCP</span>
            {clientLogos.map(({ name, Icon }) => (
              <span key={name} aria-hidden className="grid w-11 place-items-center border-l border-[color:var(--ov-line-strong)]">
                <Icon className="size-[17px]" />
              </span>
            ))}
          </a>
          <Link href="/contact" className={btnSecondary}>
            Talk to sales
          </Link>
        </div>
      </div>
    </section>
  );
}
