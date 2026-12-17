import { NextResponse } from "next/server";

import { reviewEnabled } from "@/lib/review/enabled";
import { listSuggestions, saveSuggestion, suggestionSchema } from "@/lib/review/store";

// The translation review tool's suggestions: POST saves one, GET lists them all,
// newest first. Staging and development only (lib/review/enabled.ts).

export const dynamic = "force-dynamic";

const notFound = () => NextResponse.json({ error: "Not found" }, { status: 404 });

export async function GET() {
  if (!reviewEnabled) return notFound();
  try {
    return NextResponse.json({ suggestions: await listSuggestions() });
  } catch (error) {
    console.error("Review list failed:", error);
    return NextResponse.json({ error: "Could not load the suggestions" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!reviewEnabled) return notFound();
  const parsed = suggestionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "That suggestion is not complete" }, { status: 400 });
  if (!parsed.data.suggestion && !parsed.data.comment) {
    return NextResponse.json({ error: "Write the new wording or a comment" }, { status: 400 });
  }
  try {
    return NextResponse.json({ suggestion: await saveSuggestion(parsed.data) });
  } catch (error) {
    console.error("Review save failed:", error);
    return NextResponse.json({ error: "Could not save the suggestion" }, { status: 500 });
  }
}
