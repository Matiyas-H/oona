import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";

import type { DetailPage } from "@/config/detail-page";
import { productMenu } from "@/config/product";
import { useCases } from "@/config/use-cases";
import { btnPrimary, btnSecondary } from "@/components/redesign/buttons";
import { frame } from "@/components/redesign/frame";
import { detailIcons } from "@/components/redesign/detail-icons";
import { getI18n } from "@/lib/i18n/server";

const REGISTER = "https://dashboard.omnia-voice.com/register";
const muted = "text-[color:var(--ov-muted)]";
const eyebrow = `mb-5 font-mono text-[11px] uppercase tracking-[0.14em] ${muted}`;
const cell = "bg-[color:var(--ov-ground)] px-5 py-8 md:px-10 md:py-10";
const iconBox =
  "grid size-9 shrink-0 place-items-center rounded-[2px] border border-[color:var(--ov-line)] bg-[color:var(--ov-field)] text-[color:var(--ov-text-soft)]";
const sectionTitle = "font-heading text-[1.75rem] leading-[1.15] md:text-[2.25rem]";

function Band({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <section aria-label={label} className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>{children}</div>
    </section>
  );
}

// A use-case page (/use-cases/<slug>) or a product page (/product/<slug>):
// the same sections, with the section it belongs to in the eyebrow and the
// links to its siblings at the end. The page and section come translated.
export async function DetailArticle({
  page: u,
  section,
  more,
}: {
  page: DetailPage;
  section: { href: string; label: string };
  more: React.ReactNode;
}) {
  const { t, href } = await getI18n();
  return (
    <article>
      <header className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} px-5 py-16 md:px-10 md:py-24`}>
          <p className={eyebrow}>
            <Link href={section.href} className="transition-colors hover:text-[color:var(--ov-text)]">
              {section.label}
            </Link>
            <span aria-hidden> / </span>
            {u.name}
          </p>
          <h1 className="max-w-[20ch] font-heading text-[2.5rem] leading-[1.05] [text-wrap:balance] md:text-[4rem]">
            {u.title}
          </h1>
          <p className={`mt-6 max-w-[60ch] text-lg leading-relaxed md:text-xl ${muted}`}>{u.intro}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={REGISTER} className={btnPrimary}>
              {t("common.getStartedForFree")}
            </Link>
            <Link href={href("/contact")} className={btnSecondary}>
              {t("common.talkToSales")}
            </Link>
          </div>
        </div>
      </header>

      <Band label={t("detailPage.whatItDoes")}>
        <h2 className={`px-5 pb-8 pt-14 md:px-10 md:pt-20 ${sectionTitle}`}>{t("detailPage.whatItDoes")}</h2>
        <ul className="grid gap-px border-t border-[color:var(--ov-line)] bg-[color:var(--ov-line)] md:grid-cols-2">
          {u.does.map(({ icon, title, body }) => {
            const Icon = detailIcons[icon];
            return (
              <li key={title} className={`grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 ${cell}`}>
                <span className={`row-span-2 ${iconBox}`}>
                  <Icon aria-hidden className="size-[18px]" strokeWidth={1.5} />
                </span>
                <h3 className="text-lg">{title}</h3>
                <p className={`mt-1 max-w-[52ch] text-[15px] leading-relaxed ${muted}`}>{body}</p>
              </li>
            );
          })}
        </ul>
      </Band>

      <Band label={t("detailPage.howToSetItUp")}>
        <h2 className={`px-5 pb-8 pt-14 md:px-10 md:pt-20 ${sectionTitle}`}>{t("detailPage.howToSetItUp")}</h2>
        <ol className="grid gap-px border-t border-[color:var(--ov-line)] bg-[color:var(--ov-line)] md:grid-cols-3">
          {u.steps.map((s, i) => (
            <li key={s.title} className={cell}>
              <p className={`font-mono text-[12px] ${muted}`}>{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-lg md:mt-6">{s.title}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{s.body}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band label={t("detailPage.questionsAndDocumentation")}>
        <div className="grid gap-px bg-[color:var(--ov-line)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className={cell}>
            <h2 className={sectionTitle}>{t("detailPage.questions")}</h2>
            <div className="mt-8 divide-y divide-[color:var(--ov-line)] border-y border-[color:var(--ov-line)]">
              {u.faq.map((f) => (
                <details key={f.question} className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus
                      aria-hidden
                      className={`mt-1 size-4 shrink-0 transition-transform group-open:rotate-45 ${muted}`}
                    />
                  </summary>
                  <p className={`max-w-[60ch] pb-6 text-[15px] leading-relaxed ${muted}`}>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className={cell}>
            <h2 className="text-lg">{t("detailPage.inTheGuide")}</h2>
            <ul className="mt-6 divide-y divide-[color:var(--ov-line)] border-y border-[color:var(--ov-line)]">
              {u.docs.map((d) => (
                <li key={d.href}>
                  <Link
                    href={d.href}
                    className="group flex items-center justify-between gap-3 py-4 text-[15px] text-[color:var(--ov-text-soft)] transition-colors hover:text-[color:var(--ov-text)]"
                  >
                    {d.label}
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band label={t("common.getStarted")}>
        <div className="flex flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <h2 className={sectionTitle}>{t("common.tryItOnYourOwn")}</h2>
            <p className={`mt-2 ${muted}`}>{t("common.startFreeWith15Minutes")}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={REGISTER} className={btnPrimary}>
              {t("common.getStartedForFree")}
            </Link>
            <Link href={href("/contact")} className={btnSecondary}>
              {t("common.talkToSales")}
            </Link>
          </div>
        </div>
      </Band>

      {more}
    </article>
  );
}

// A grid of the use cases, each with its one-line tagline: the end of every
// use-case page (without the current one) and the body of /use-cases. The
// title comes translated.
export async function UseCaseLinks({ current, title }: { current?: string; title: string }) {
  const { href, localize } = await getI18n();
  const items = localize(useCases.filter((u) => u.slug !== current));
  return (
    <nav aria-label={title} className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <p className="px-5 pb-6 pt-12 text-[17px] font-medium md:px-10">{title}</p>
        <ul className="grid gap-px border-t border-[color:var(--ov-line)] bg-[color:var(--ov-line)] sm:grid-cols-2 lg:grid-cols-3">
          {items.map((u) => (
            <li key={u.slug} className="bg-[color:var(--ov-ground)]">
              <Link
                href={href(`/use-cases/${u.slug}`)}
                className="group flex h-full items-start justify-between gap-3 px-5 py-6 transition-colors hover:bg-[color:var(--ov-hover)] md:px-10"
              >
                <span>
                  <span className="block text-[16px]">{u.name}</span>
                  <span className={`mt-1 block text-[14px] ${muted}`}>{u.tagline}</span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className={`mt-1 size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${muted}`}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

// The product pages and links, in their three groups: the end of every
// product page (without the current one) and the body of /product. The title
// comes translated; `current` is the English path.
export async function ProductLinks({ current, title }: { current?: string; title: string }) {
  const { href, localize } = await getI18n();
  const menu = localize(productMenu());
  const here = current && href(current);
  return (
    <nav aria-label={title} className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <p className="px-5 pb-6 pt-12 text-[17px] font-medium md:px-10">{title}</p>
        <div className="grid gap-px border-t border-[color:var(--ov-line)] bg-[color:var(--ov-line)] lg:grid-cols-3">
          {menu.map(({ group, items }) => (
            <div key={group} className="bg-[color:var(--ov-ground)]">
              <p className={`px-5 pb-2 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] md:px-10 lg:px-6 ${muted}`}>
                {group}
              </p>
              <ul>
                {items
                  .filter((i) => i.href !== here)
                  .map((i) => (
                    <li key={i.href}>
                      <Link
                        href={i.href}
                        className="group flex items-start justify-between gap-3 px-5 py-4 transition-colors hover:bg-[color:var(--ov-hover)] md:px-10 lg:px-6"
                      >
                        <span>
                          <span className="block text-[16px]">{i.name}</span>
                          <span className={`mt-1 block text-[14px] ${muted}`}>{i.tagline}</span>
                        </span>
                        <ArrowUpRight
                          aria-hidden
                          className={`mt-1 size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${muted}`}
                        />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
