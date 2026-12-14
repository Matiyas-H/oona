import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";

import { AttributionCapture } from "@/components/attribution-capture";
import { CookieBanner } from "@/components/cookie-banner";
import { GoogleTag } from "@/components/google-tag";
import { GridNav } from "@/components/redesign/grid-nav";
import { lunaSectionPages } from "@/components/redesign/preview-links";
import { PreviewStrip } from "@/components/redesign/preview-strip";
import { themeCss } from "@/components/redesign/theme";
import { themeBootScript } from "@/components/redesign/theme-switcher";
import { WordmarkFooter } from "@/components/redesign/wordmark-footer";
import { LandingVoiceControl } from "@/components/voice/landing-voice-control";

// Preview of the redesigned site, served under /redesign. Kept out of search
// so it never competes with the live pages it duplicates.
export const metadata: Metadata = {
  title: "Omnia Voice — new design preview",
  robots: { index: false, follow: false },
};

// The dashboard's faces (o-d): Geist for text and Geist Mono for labels and
// controls (vendored, like it does), Bricolage Grotesque for headlines. All
// three are under the SIL Open Font License.
const ovSans = localFont({ src: "./fonts/Geist-Variable.woff2", variable: "--font-ov-sans", weight: "100 900", display: "swap" });
const ovMono = localFont({ src: "./fonts/GeistMono-Variable.woff2", variable: "--font-ov-mono", weight: "100 900", display: "swap" });
// The dashboard's vendored Bricolage file holds a single weight, so bold
// headlines could not render; Next's Google loader (as this repo already uses
// for Inter and Urbanist) serves the full 200–800 range.
const ovDisplay = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-ov-display", display: "swap" });

// Nav, footer and Luna live here rather than on each page: a layout stays
// mounted across navigation, so a Luna session survives moving between pages.
// Attribution and the Google tag match the live marketing layout, so a visitor
// who opens the preview is measured exactly as on the current site.
export default function RedesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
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

      <PreviewStrip />

      <GridNav />
      <main>{children}</main>
      <WordmarkFooter />
      <LandingVoiceControl sectionPages={lunaSectionPages} variant="redesign" />
      {/* The banner is a light card that inherits text colour; keep it dark. */}
      <div className="text-[#1a1a1a]">
        <CookieBanner />
      </div>
      <GoogleTag />
    </div>
  );
}
