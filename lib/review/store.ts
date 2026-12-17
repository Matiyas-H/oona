import { get, list, put } from "@vercel/blob";
import { Resend } from "resend";
import { z } from "zod";

// Suggestions from reviewers, one private JSON file each in the project's Blob
// store, under translation-review/fi/. Each new one is also emailed to
// REVIEW_NOTIFY_TO when that is set.

const PREFIX = "translation-review/fi/";

export const suggestionSchema = z.object({
  // The text's place in the catalogue (see lib/review/catalog.ts), or null when
  // the tool could not tell which text was clicked.
  ref: z.string().max(200).nullable(),
  en: z.string().max(20000).nullable(),
  fi: z.string().max(20000),
  // fi is a piece of the text at ref (a table cell, a list item), not all of it.
  part: z.boolean().default(false),
  suggestion: z.string().trim().max(20000),
  comment: z.string().trim().max(5000),
  name: z.string().trim().max(100),
  page: z.string().max(500),
});

export type SuggestionInput = z.infer<typeof suggestionSchema>;
export type Suggestion = SuggestionInput & { id: string; at: string };

export async function saveSuggestion(input: SuggestionInput): Promise<Suggestion> {
  const at = new Date().toISOString();
  const id = `${at.replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}`;
  const suggestion: Suggestion = { id, at, ...input };
  await put(`${PREFIX}${id}.json`, JSON.stringify(suggestion, null, 2), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
  });
  await notify(suggestion).catch((error) => console.error("Review email failed:", error));
  return suggestion;
}

export async function listSuggestions(): Promise<Suggestion[]> {
  const files: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
    files.push(...page.blobs.map((b) => b.pathname));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const read = async (pathname: string): Promise<Suggestion | null> => {
    const result = await get(pathname, { access: "private", useCache: false });
    if (!result?.stream) return null;
    return JSON.parse(await new Response(result.stream).text()) as Suggestion;
  };
  const all = await Promise.all(files.map(read));
  return all.filter((s): s is Suggestion => s !== null).sort((a, b) => b.at.localeCompare(a.at));
}

async function notify(s: Suggestion) {
  const to = process.env.REVIEW_NOTIFY_TO;
  if (!to || !process.env.RESEND_API_KEY) return;
  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({
    from: process.env.EMAIL_FROM || "noreply@omnia-voice.com",
    to,
    subject: `Finnish review: ${s.name || "a reviewer"} suggested a change`,
    text: [
      `Page: ${s.page}`,
      `Where: ${s.ref ?? "(not matched to a translation)"}`,
      "",
      "ENGLISH",
      s.en ?? "(unknown)",
      "",
      s.part ? "FINNISH NOW (a piece of the passage)" : "FINNISH NOW",
      s.fi,
      "",
      "SUGGESTED",
      s.suggestion || "(no new wording)",
      "",
      "COMMENT",
      s.comment || "(none)",
      "",
      `From: ${s.name || "(no name)"}`,
    ].join("\n"),
  });
}
