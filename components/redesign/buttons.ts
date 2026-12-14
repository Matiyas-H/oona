// The site's buttons: rectangular, mono uppercase, from the dashboard. A plain
// module so client and server components share them.
const btn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-[2px] px-5 font-mono text-[12px] uppercase tracking-[0.08em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ov-line-stronger)] disabled:opacity-50";
export const btnPrimary = `${btn} bg-[color:var(--ov-btn)] font-medium text-[color:var(--ov-btn-text)] hover:bg-[color:var(--ov-btn-hover)]`;
export const btnSecondary = `${btn} border border-[color:var(--ov-line)] bg-[color:var(--ov-field)] hover:border-[color:var(--ov-line-strong)]`;
