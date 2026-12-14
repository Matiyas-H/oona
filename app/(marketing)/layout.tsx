import { Suspense } from "react";

import { marketingConfig } from "@/config/marketing";
import { getCurrentUser } from "@/lib/session";
import { NavBar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { AttributionCapture } from "@/components/attribution-capture";
import { CookieBanner } from "@/components/cookie-banner";
import { GoogleTag } from "@/components/google-tag";
import { LandingVoiceControl } from "@/components/voice/landing-voice-control";
import { lunaSectionPages } from "@/components/redesign/luna-pages";
import { themeCss } from "@/components/redesign/theme";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default async function MarketingLayout({
  children,
}: MarketingLayoutProps) {
  const user = await getCurrentUser();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Suspense fallback="...">
        <AttributionCapture />
        <NavBar user={user} items={marketingConfig.mainNav} scroll={true} />
      </Suspense>
      <main className="flex-1">{children}</main>
      <SiteFooter />
      {/* The comparison and legal pages keep their own design until they are
          redesigned, but Luna is the redesign's: the same facts, and sections
          that take the visitor to the homepage. Her panel reads the redesign's
          colours from this wrapper. */}
      <style dangerouslySetInnerHTML={{ __html: themeCss }} />
      <div className="ov-root">
        <LandingVoiceControl sectionPages={lunaSectionPages} variant="redesign" />
      </div>
      <CookieBanner />
      <GoogleTag />
    </div>
  );
}
