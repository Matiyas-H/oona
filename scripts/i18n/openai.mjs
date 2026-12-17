// The OpenAI call the translation scripts share. Needs OPENAI_API_KEY in the
// environment; I18N_MODEL picks the model (default gpt-6.2-sol).

import fs from "node:fs";
import path from "node:path";

export const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
export const MODEL = process.env.I18N_MODEL || "gpt-6.2-sol";

export const readJson = (rel, fallback) =>
  fs.existsSync(path.join(root, rel)) ? JSON.parse(fs.readFileSync(path.join(root, rel), "utf8")) : fallback;
export const writeJson = (rel, data) =>
  fs.writeFileSync(path.join(root, rel), JSON.stringify(data, null, 2) + "\n");

export function glossary() {
  const file = path.join(root, "messages/glossary.md");
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
}

// Who the translator is. Both scripts start their instructions with this.
export const VOICE = `You are a senior Finnish B2B copywriter localising the website of Omnia Voice, a Helsinki company whose platform lets businesses build, test and run AI voice agents that answer and make phone calls (customer service, sales, contact centres).

Write the Finnish a Finnish marketing lead would publish: natural, concise, confident and idiomatic. Transcreate rather than translate word for word; restructure sentences when English word order sounds foreign in Finnish. Address the reader with "sinä" forms, as Finnish SaaS sites do. Use the Finnish number format (0,08 $, 1 000) and Finnish punctuation.
Keep unchanged: product and company names (Omnia, Omnia Voice, Luna, Omnia Meet, Twilio, Telnyx, Plivo, Amazon Connect, Genesys, Gemini Live, GPT Realtime, GPT-Live, Setera, Nitor, Houston Inc., Vapi, Retell…), technical acronyms (MCP, SIP, PBX, STT, LLM, TTS, CRM, API, IVR, SDK, OAuth), code, URLs, email addresses, order numbers and times.
Follow the glossary exactly; it fixes the terms used across the site.`;

export async function complete(system, user, { json = true } = {}) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("Set OPENAI_API_KEY to translate.");
  for (let attempt = 1; ; attempt++) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        reasoning_effort: "medium",
        ...(json ? { response_format: { type: "json_object" } } : {}),
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    if (res.ok) {
      const body = await res.json();
      const text = body.choices[0].message.content;
      return json ? JSON.parse(text) : text;
    }
    const detail = (await res.text()).slice(0, 300);
    if (attempt >= 3 || ![429, 500, 502, 503, 504].includes(res.status)) {
      throw new Error(`OpenAI ${res.status}: ${detail}`);
    }
    await new Promise((r) => setTimeout(r, 5000 * attempt));
  }
}

// Runs fn over items, `limit` at a time.
export async function pool(items, limit, fn) {
  const out = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i], i);
      }
    }),
  );
  return out;
}
