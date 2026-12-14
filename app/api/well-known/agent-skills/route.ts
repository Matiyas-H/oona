import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

// Agent Skills discovery index (https://github.com/cloudflare/agent-skills-discovery-rfc),
// served at /.well-known/agent-skills/index.json. Each skill's digest is the
// SHA-256 of the file as served, worked out at build time so it never goes
// stale when the SKILL.md is edited.
const skills = [
  {
    name: "omnia-voice",
    type: "skill-md",
    description:
      "Build, test and deploy voice AI agents on Omnia Voice through its hosted MCP server or REST API: phone and web calls, transfers, campaigns, 50+ languages.",
    url: "/.well-known/agent-skills/omnia-voice/SKILL.md",
  },
];

export async function GET() {
  const entries = await Promise.all(
    skills.map(async (skill) => {
      const file = await readFile(path.join(process.cwd(), "public", skill.url));
      return { ...skill, digest: `sha256:${createHash("sha256").update(file).digest("hex")}` };
    }),
  );

  const index = {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    name: "Omnia Voice",
    description: "Agent-discovery index for Omnia Voice, a platform for voice AI agents.",
    skills: entries,
  };

  return new Response(JSON.stringify(index, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
