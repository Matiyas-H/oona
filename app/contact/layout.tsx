import { Suspense } from "react";

import { marketingConfig } from "@/config/marketing";
import { getCurrentUser } from "@/lib/session";
import { NavBar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { CookieBanner } from "@/components/cookie-banner";
import { GoogleTag } from "@/components/google-tag";
import { pageMetadata } from "@/lib/metadata";

// Here rather than in page.tsx, which is a client component and cannot export
// metadata. Before this the page had no title of its own: just "Omnia Voice".
export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Sales",
  description:
    "Talk to the Omnia Voice team about voice AI agents for your phone lines, volume pricing, custom integrations or self-hosting. We reply within 24 hours.",
});

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default async function MarketingLayout({
  children,
}: MarketingLayoutProps) {
  const user = await getCurrentUser();

  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback="...">
        <NavBar user={user} items={marketingConfig.mainNav} scroll={true} />
      </Suspense>
      <main className="flex-1">{children}</main>
      <SiteFooter />
      {/* As on the other marketing pages: GTM measures the sent form here. */}
      <CookieBanner />
      <GoogleTag />
    </div>
  );
}
