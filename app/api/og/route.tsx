import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { ogImageSchema } from "@/lib/validations/og";

// The share image for every public page (see ogImageUrl in config/site.ts).
//
// This replaced the starter kit's card, which said "SaaS Starter" and "Open
// Source Designer" and drew an <img src="/">. A relative image source makes
// the renderer throw once the response has started, so every request got a
// 200 with an empty body: every shared link showed no image.

// Runs on Node.js (the Edge runtime is deprecated). The fonts are read from
// disk; next.config.js lists them in outputFileTracingIncludes so they ship
// with the function.
const interRegular = readFile(join(process.cwd(), "assets/fonts/Inter-Regular.ttf"));
const calSans = readFile(join(process.cwd(), "assets/fonts/CalSans-SemiBold.ttf"));

export async function GET(req: Request) {
  try {
    const [fontRegular, fontHeading] = await Promise.all([interRegular, calSans]);

    const url = new URL(req.url);
    const values = ogImageSchema.parse(Object.fromEntries(url.searchParams));
    const heading =
      values.heading.length > 100 ? `${values.heading.substring(0, 100)}…` : values.heading;
    const fontSize = heading.length > 60 ? "60px" : "76px";

    const dark = values.mode === "dark";
    const ground = dark ? "#1a1a1a" : "#FAFAF9";
    const ink = dark ? "#FAFAF9" : "#1a1a1a";
    const muted = dark ? "rgba(250,250,249,0.6)" : "rgba(26,26,26,0.6)";

    return new ImageResponse(
      (
        <div
          tw="flex flex-col w-full h-full p-16"
          style={{ background: ground, color: ink, fontFamily: "Inter" }}
        >
          <div tw="flex items-center">
            <div tw="flex w-4 h-4" style={{ background: "#2D5A27" }} />
            <div tw="flex ml-4 text-3xl" style={{ fontFamily: "Cal Sans" }}>
              Omnia Voice
            </div>
          </div>

          <div tw="flex flex-col flex-1 justify-center">
            {values.type !== "Omnia Voice" && (
              <div tw="flex text-xl uppercase tracking-widest mb-6" style={{ color: muted }}>
                {values.type}
              </div>
            )}
            <div
              tw="flex leading-[1.1]"
              style={{ fontFamily: "Cal Sans", fontSize, maxWidth: "1000px" }}
            >
              {heading}
            </div>
          </div>

          <div tw="flex text-2xl" style={{ color: muted }}>
            omnia-voice.com
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts: [
          { name: "Inter", data: fontRegular, weight: 400, style: "normal" },
          { name: "Cal Sans", data: fontHeading, weight: 700, style: "normal" },
        ],
      },
    );
  } catch (error) {
    return new Response(`Failed to generate image`, {
      status: 500,
    });
  }
}
