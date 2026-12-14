import "@/styles/globals.css";

import { ThemeProvider } from "next-themes";

import { siteConfig } from "@/config/site";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@/components/analytics";
import { TailwindIndicator } from "@/components/tailwind-indicator";

export const metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  creator: "Omnia-Voice",
  metadataBase: new URL(siteConfig.url),
  // No canonical and no og:url here: both would be inherited by every page
  // that does not set its own and point it at the homepage. Public pages set
  // theirs through pageMetadata() in lib/metadata.ts.
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        // Browser extensions write to <body> before React loads (Grammarly adds
        // data-gr-ext-installed), which React reports as a hydration mismatch.
        // This covers <body>'s own attributes only, not anything inside it.
        suppressHydrationWarning
        // The fonts are loaded by the (redesign) layout, which every page uses.
        className="min-h-screen overflow-x-hidden bg-background font-sans antialiased"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Analytics />
          <Toaster />
          <TailwindIndicator />
        </ThemeProvider>
      </body>
    </html>
  );
}
