/**
 * The redesign's colour tokens and type, taken from the dashboard (o-d):
 * its landing design system (styles/globals.css, .omnia-landing) and its
 * fonts. Bright white, near-black ink, forest green (#2f5e2a, the logo's
 * green) as the single accent, used on small shapes only; Bricolage
 * Grotesque for headlines, Geist for text, Geist Mono for labels and
 * controls; rectangular controls. Text never sits on a coloured block.
 * Components only ever use var(--ov-*), so a colour change is a change here
 * and nowhere else.
 *
 * Dark is the default: the block under :not([data-theme="light"]) overrides
 * the light values below unless the visitor picked Light in the footer.
 * .ov-panel is a raised block (the trust section).
 */
export const themeCss = `
.ov-root {
  --ov-ground: #FFFFFF;
  --ov-ground-glass: rgba(255, 255, 255, 0.92);
  --ov-text: #0A0E09;
  --ov-text-soft: #2C3229;
  --ov-muted: #5A6055;
  --ov-line: #E6E8E1;
  --ov-line-strong: #CFD4C8;
  --ov-line-stronger: #82887C;
  --ov-hover: rgba(10, 14, 9, 0.04);
  --ov-brand: #2F5E2A;
  --ov-brand-hover: #24491F;
  --ov-brand-tint: #ECF1EA;
  --ov-on-brand: #FFFFFF;
  --ov-accent: #2F5E2A;
  --ov-accent-line: #CFD4C8;
  --ov-accent-faint: #ECF1EA;
  --ov-btn: #0A0E09;
  --ov-btn-hover: #2E352D;
  --ov-btn-text: #FFFFFF;
  --ov-field: #F4F6EF;
  --ov-field-alt: #F8F9F5;
  --ov-wave: #E6E8E1;
  --ov-wave-peak: #CFD4C8;
  --ov-mark-dim: #F4F6EF;
  --ov-mark-lit: #CFD4C8;
  background-color: var(--ov-ground);
  color: var(--ov-text);
  font-feature-settings: "ss01", "cv01";
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.ov-panel {
  --ov-ground: #F4F6EF;
  --ov-field: #FFFFFF;
  --ov-field-alt: #FFFFFF;
  background-color: var(--ov-ground);
  color: var(--ov-text);
}

/* Dark, the default. Light (above) applies when the footer sets data-theme="light". */
.ov-root:not([data-theme="light"]) {
  --ov-ground: #141417; --ov-ground-glass: rgba(20, 20, 23, 0.92);
  --ov-text: #E9E9E4; --ov-text-soft: #D2D2D0; --ov-muted: #AEAEB4;
  --ov-line: #2A2A2F; --ov-line-strong: #3F3F46; --ov-line-stronger: #71717A;
  --ov-hover: rgba(250, 250, 251, 0.05);
  --ov-accent: #6FA866; --ov-accent-line: #3F3F46; --ov-accent-faint: #27272B;
  --ov-brand-tint: rgba(250, 250, 251, 0.06);
  --ov-btn: #F1F1F3; --ov-btn-hover: #FFFFFF; --ov-btn-text: #101013;
  --ov-field: #1C1C20; --ov-field-alt: #18181B;
  --ov-wave: #27272B; --ov-wave-peak: #3F3F46; --ov-mark-dim: #1A1A1E; --ov-mark-lit: #3F3F46;
}
.ov-root:not([data-theme="light"]) .ov-panel { --ov-ground: #1C1C20; --ov-field: #141417; --ov-field-alt: #141417; }

/* Type, as in the dashboard: Bricolage headlines, Geist text, Geist Mono labels. */
.ov-root .font-heading { font-family: var(--font-ov-display), var(--font-ov-sans), system-ui, sans-serif; font-weight: 600; letter-spacing: -0.03em; }
/* Bold: the hero headline heaviest, section and card titles semibold. */
.ov-root h1.font-heading { font-weight: 700; }
.ov-root main h3 { font-weight: 600; letter-spacing: -0.01em; }
.ov-root .font-mono, .ov-root code, .ov-root pre { font-family: var(--font-ov-mono), ui-monospace, monospace; }
.ov-root .font-bold, .ov-root .font-semibold { font-weight: 600; }

/* Rectangular, like the dashboard's controls: small radii only. */
.ov-root .rounded-md, .ov-root .rounded-lg, .ov-root .rounded-xl { border-radius: 4px; }

/* The accent colour marks small shapes only; text set in it reads as plain text. */
.ov-root [class*="text-[color:var(--ov-accent)]"] { color: var(--ov-text) !important; }

/* No drop shadows. Outlined boxes take the grid line and small corners. */
.ov-root [class*="shadow-["] { box-shadow: none !important; }
.ov-root .border-black\\/30 { border-color: var(--ov-line) !important; border-radius: 4px; overflow: hidden; }
.ov-root pre { border-radius: 4px; }

/* The demo is shared with the live site and draws in that site's green
   (#2D5A27). Inside the redesign it takes this palette's button colours. */
.ov-demo [class*="bg-[#2D5A27]"] { background-color: var(--ov-btn) !important; color: var(--ov-btn-text) !important; }
.ov-demo [class*="bg-[#2D5A27]/10"], .ov-demo [class*="bg-[#2D5A27]/20"] { background-color: var(--ov-hover) !important; color: inherit !important; }
.ov-demo [class*="text-[#2D5A27]"] { color: var(--ov-text) !important; }
.ov-demo [class*="border-[#2D5A27]"] { border-color: var(--ov-line-strong) !important; }

/* A row of names that drifts sideways: the list is drawn twice, so moving
   it by half its width loops without a seam. Hover pauses it; reduced
   motion stops it and lets the row scroll by hand. */
@keyframes ov-marquee { to { transform: translate3d(-50%, 0, 0); } }
.ov-marquee { animation: ov-marquee var(--ov-marquee-time, 60s) linear infinite; }
.ov-marquee-reverse { animation-direction: reverse; }
.ov-marquee-row:hover .ov-marquee { animation-play-state: paused; }
.ov-marquee-row { -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
@media (prefers-reduced-motion: reduce) {
  .ov-marquee { animation: none; }
  .ov-marquee-row { overflow-x: auto; -webkit-mask-image: none; mask-image: none; }
  .ov-marquee [data-copy] { display: none; }
}
`;
