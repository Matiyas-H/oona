// The comparison pages, served by app/(marketing)/[...slug] from
// content/pages/*.mdx. One list for the footer, the sitemap and the "other
// comparisons" links at the end of each page, so a new comparison is linked
// everywhere at once. Google left five of the six unindexed while the sitemap
// was the only thing pointing at them.
//
// A new page still has to be added to publicRoutes in routes.ts on purpose.
export const comparisons = [
  { slug: "vapi-alternative", label: "Vapi alternative" },
  { slug: "retell-alternative", label: "Retell alternative" },
  { slug: "bland-alternative", label: "Bland AI alternative" },
  { slug: "elevenlabs-alternative", label: "ElevenLabs alternative" },
  { slug: "deepgram-alternative", label: "Deepgram alternative" },
  { slug: "openai-realtime-alternative", label: "OpenAI Realtime alternative" },
] as const;
