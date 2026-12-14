import type { Metadata } from "next";
import Link from "next/link";

// The 404 for a URL that matches no page. proxy.ts already answers most of
// these with the same page; this covers what reaches Next.js. It renders
// outside the root layout (app/[lang]/layout.tsx), so it is self-contained.

export const metadata: Metadata = {
  title: "Page not found — Omnia Voice",
};

const css = `
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
       background:#FAFAF9;color:#1a1a1a;
       font:400 16px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
  main{text-align:center;padding:2rem}
  h1{font-size:3rem;margin:0 0 .5rem;letter-spacing:-.02em}
  p{margin:0 0 1.5rem;color:rgba(26,26,26,.6)}
  a{display:inline-block;padding:.75rem 1.5rem;background:#1a1a1a;color:#fff;
    text-decoration:none;font-size:.875rem;letter-spacing:.02em}
  a:hover{background:#333}`;

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <main>
          <h1>404</h1>
          <p>That page doesn&apos;t exist.</p>
          <Link href="/">Back to Omnia Voice</Link>
        </main>
      </body>
    </html>
  );
}
