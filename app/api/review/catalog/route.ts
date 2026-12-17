import { NextResponse } from "next/server";

import { buildCatalog } from "@/lib/review/catalog";
import { reviewEnabled } from "@/lib/review/enabled";

// The English and Finnish of every translated text, built once per deployment
// for the review tool. Staging and development only.

export const dynamic = "force-static";

export function GET() {
  if (!reviewEnabled) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ entries: buildCatalog() });
}
