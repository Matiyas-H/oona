// The comparison pages, served by app/(marketing)/[...slug] from
// content/pages/*.mdx. One list for the footer, the sitemap and the "other
// comparisons" links at the end of each page, so a new comparison is linked
// everywhere at once. Google left five of the six unindexed while the sitemap
// was the only thing pointing at them.
//
// A new page still has to be added to publicRoutes in routes.ts on purpose.
export const comparisons = [
  { slug: "vapi-alternative", label: "comparisons.vapiAlternative.vapiAlternative" },
  { slug: "retell-alternative", label: "comparisons.retellAlternative.retellAlternative" },
  { slug: "bland-alternative", label: "comparisons.blandAlternative.blandAiAlternative" },
  { slug: "elevenlabs-alternative", label: "comparisons.elevenlabsAlternative.elevenlabsAlternative" },
  { slug: "deepgram-alternative", label: "comparisons.deepgramAlternative.deepgramAlternative" },
  { slug: "openai-realtime-alternative", label: "comparisons.openaiRealtimeAlternative.openaiRealtimeAlternative" },
] as const;
