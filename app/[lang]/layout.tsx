import "@/styles/globals.css";

import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";

import { marketingConfig } from "@/config/marketing";
import { productMenu } from "@/config/product";
import { siteConfig } from "@/config/site";
import { useCases } from "@/config/use-cases";
import { AttributionCapture } from "@/components/attribution-capture";
import { Analytics } from "@/components/analytics";
import { CookieBanner } from "@/components/cookie-banner";
import { GoogleTag } from "@/components/google-tag";
import { GridNav, type NavData } from "@/components/redesign/grid-nav";
import { lunaSectionPages } from "@/components/redesign/luna-pages";
import { themeCss } from "@/components/redesign/theme";
import { themeBootScript } from "@/components/redesign/theme-switcher";
import { WordmarkFooter } from "@/components/redesign/wordmark-footer";
import { TranslationReview } from "@/components/review/translation-review";
import { TailwindIndicator } from "@/components/tailwind-indicator";
import { Toaster } from "@/components/ui/toaster";
import { LandingVoiceControl } from "@/components/voice/landing-voice-control";
import { I18nProvider } from "@/lib/i18n/client";
import { localizeHref, locales } from "@/lib/i18n/paths";
import { clientMessages, getI18n } from "@/lib/i18n/server";
import { reviewEnabled } from "@/lib/review/enabled";

// The root layout of every page, in both languages: English pages are
// app/[lang]/… with lang "en" (proxy.ts serves them without the prefix),
// Finnish ones with lang "fi" at /fi/…. Each page states its own metadata
// (lib/metadata.ts); this supplies the rest.

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata() {
  const { t } = await getI18n();
  const description = t(siteConfig.description);
  return {
    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    creator: "Omnia-Voice",
    metadataBase: new URL(siteConfig.url),
    // No canonical and no og:url here: both would be inherited by every page
    // that does not set its own and point it at the homepage. Public pages set
    // theirs through pageMetadata() in lib/metadata.ts.
    openGraph: {
      type: "website",
      title: siteConfig.name,
      description,
      siteName: siteConfig.name,
      images: [siteConfig.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.name,
      description,
      images: [siteConfig.ogImage],
      creator: "",
    },
    icons: {
      icon: [
        { url: "/favicon.ico", type: "image/x-icon" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      shortcut: "/favicon-32x32.png",
      apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
  };
}

// The dashboard's faces (o-d): Geist for text and Geist Mono for labels and
// controls (vendored, like it does), Bricolage Grotesque for headlines. All
// three are under the SIL Open Font License.
const ovSans = localFont({ src: "./fonts/Geist-Variable.woff2", variable: "--font-ov-sans", weight: "100 900", display: "swap" });
const ovMono = localFont({ src: "./fonts/GeistMono-Variable.woff2", variable: "--font-ov-mono", weight: "100 900", display: "swap" });
// The dashboard's vendored Bricolage file holds a single weight, so bold
// headlines could not render; Next's Google loader serves the full 200–800
// range. Latin only: the site's text (Finnish included: ä, ö and å are in
// it) has no latin-ext characters, and each subset is another preloaded file
// the headline waits behind.
const ovDisplay = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-ov-display", display: "swap" });

// Nav, footer and Luna live here rather than on each page: a layout stays
// mounted across navigation, so a Luna session survives moving between pages.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang, localize } = await getI18n();
  // The nav's menus, built here so the config they come from stays on the
  // server, and translated here: the nav only gets the result.
  const useCaseItems = useCases.map((u) => ({ name: u.name, tagline: u.tagline, href: `/use-cases/${u.slug}` }));
  const navMenus: NavData = localize({
    product: productMenu().map(({ group, items }) => ({ heading: group, items })),
    useCases: [{ items: useCaseItems.slice(0, 3) }, { items: useCaseItems.slice(3) }],
    links: marketingConfig.mainNav.map(({ title, href }) => ({ title, href })),
  });
  // Luna's section links stay in the page's language.
  const sectionPages = Object.fromEntries(
    Object.entries(lunaSectionPages).map(([id, href]) => [id, localizeHref(lang, href)]),
  );

  return (
    <html
      lang={lang}
      // On staging, reviewers must see the real Finnish, not their browser's
      // automatic translation of it.
      translate={reviewEnabled && lang === "fi" ? "no" : undefined}
      suppressHydrationWarning
    >
      <head />
      <body
        // Browser extensions write to <body> before React loads (Grammarly adds
        // data-gr-ext-installed), which React reports as a hydration mismatch.
        // This covers <body>'s own attributes only, not anything inside it.
        suppressHydrationWarning
        className="min-h-screen overflow-x-hidden bg-background font-sans antialiased"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <I18nProvider lang={lang} messages={clientMessages(lang)}>
            <div
              // The boot script may set data-theme="light" before React hydrates.
              suppressHydrationWarning
              className={`ov-root ${ovSans.variable} ${ovMono.variable} ${ovDisplay.variable} min-h-screen overflow-x-clip bg-[color:var(--ov-ground)] text-[color:var(--ov-text)] antialiased`}
              style={{ fontFamily: "var(--font-ov-sans), system-ui, sans-serif" }}
            >
              {/* Raw CSS: as a text child React would escape quotes differently on
                  server and client and fail hydration. Section jumps (anchors, and
                  Luna's scrollIntoView) clear the sticky nav. */}
              <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
              <style
                dangerouslySetInnerHTML={{
                  __html: "html { scroll-padding-top: 56px; }" + themeCss,
                }}
              />
              <AttributionCapture />

              <GridNav menus={navMenus} />
              <main>{children}</main>
              <WordmarkFooter />
              <LandingVoiceControl sectionPages={sectionPages} variant="redesign" />
              {/* The banner is a light card that inherits text colour; keep it dark. */}
              <div className="text-[#1a1a1a]">
                <CookieBanner />
              </div>
              <GoogleTag />
              {/* Staging only: Finnish reviewers suggest better wording. */}
              {reviewEnabled && lang === "fi" ? <TranslationReview /> : null}
            </div>
          </I18nProvider>
          <Analytics />
          <Toaster />
          <TailwindIndicator />
        </ThemeProvider>
      </body>
    </html>
  );
}
