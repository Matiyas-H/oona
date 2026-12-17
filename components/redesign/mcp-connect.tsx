"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { useI18n } from "@/lib/i18n/client";

// How to add the hosted MCP server in each client, as the omnia-voice-mcp
// README gives it. Sign-in is OAuth: no key to copy.
export const MCP_URL = "https://mcp.omnia-voice.com";

const clients: { name: string; how: string; code?: string }[] = [
  { name: "Claude", how: "mcpConnect.settingsConnectorsAddCustomConnector" },
  { name: "ChatGPT", how: "mcpConnect.inDeveloperModeAddA" },
  { name: "Claude Code", how: "mcpConnect.run", code: `claude mcp add --transport http omnia-voice ${MCP_URL}` },
  { name: "Cursor", how: "mcpConnect.addToCursorMcpJson", code: `{ "mcpServers": { "omnia-voice": { "url": "${MCP_URL}" } } }` },
  {
    name: "VS Code",
    how: "mcpConnect.run",
    code: `code --add-mcp '{"name":"omnia-voice","type":"http","url":"${MCP_URL}"}'`,
  },
];

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        void navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        });
      }}
      className="grid size-9 shrink-0 place-items-center rounded-md text-[color:var(--ov-muted)] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)]"
    >
      {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" strokeWidth={1.5} />}
    </button>
  );
}

export function McpConnect({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const [active, setActive] = useState(clients[0].name);
  const client = clients.find((c) => c.name === active) ?? clients[0];
  return (
    <div className={`w-full text-left ${className}`}>
      <div className="flex items-center gap-3 rounded-md border border-[color:var(--ov-line-strong)] bg-[color:var(--ov-field)] py-1.5 pl-4 pr-1.5">
        <code className="min-w-0 flex-1 truncate font-mono text-[15px]">{MCP_URL}</code>
        <CopyButton text={MCP_URL} label={t("mcpConnect.copyTheMcpServerUrl")} />
      </div>

      <div role="tablist" aria-label={t("mcpConnect.mcpClient")} className="mt-6 flex gap-1 overflow-x-auto">
        {clients.map((c) => (
          <button
            key={c.name}
            role="tab"
            type="button"
            aria-selected={c.name === active}
            onClick={() => setActive(c.name)}
            className={`h-8 shrink-0 whitespace-nowrap rounded-md px-2.5 text-[13px] transition-colors sm:px-3 sm:text-[14px] ${
              c.name === active
                ? "bg-[color:var(--ov-field)] text-[color:var(--ov-text)] ring-1 ring-[color:var(--ov-line-strong)]"
                : "text-[color:var(--ov-muted)] hover:text-[color:var(--ov-text)]"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-3 min-h-[4.5rem] text-[15px] text-[color:var(--ov-muted)]">
        <p>{t(client.how)}</p>
        {client.code && (
          <div className="mt-2 flex items-center gap-2 rounded-md border border-[color:var(--ov-line)] bg-[color:var(--ov-field-alt)] py-1 pl-3 pr-1">
            <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-[color:var(--ov-text-soft)]">
              {client.code}
            </code>
            <CopyButton text={client.code} label={t("mcpConnect.copyTheCommand", { name: client.name })} />
          </div>
        )}
      </div>
    </div>
  );
}

// The API, as the guide shows it: REST (voice-api/calls), the JavaScript SDK
// (voice-sdk/overview), the CLI and the TypeScript client (voice-api/build-in-code).
const codePaths: { name: string; lines: string[] }[] = [
  {
    name: "REST API",
    lines: [
      'curl -X POST "https://api.omnia-voice.com/api/v2/calls/outbound" \\',
      '  -H "X-API-Key: $OMNIA_API_KEY" \\',
      '  -H "Content-Type: application/json" \\',
      "  -d '{",
      '    "agent_id": "AGENT_ID",',
      '    "from_number_id": "NUMBER_ID",',
      '    "to": "+15555550100",',
      '    "variables": { "order_id": "NW-10482" }',
      "  }'",
    ],
  },
  {
    name: "Web SDK",
    lines: [
      "npm install @omnia-voice/sdk",
      "",
      'import { OmniaSession } from "@omnia-voice/sdk";',
      "",
      "const session = new OmniaSession({ apiKey, baseUrl: \"/your-proxy\" });",
      'session.addEventListener("transcripts", () => render(session.transcripts));',
      'await session.joinCall({ agentId: "agt_123" });',
    ],
  },
  {
    name: "CLI",
    lines: [
      "npx @omnia-voice/voice-api agents pull dental-receptionist agent.json",
      "npx @omnia-voice/voice-api agents validate agent.json",
      "npx @omnia-voice/voice-api agents push agent.json",
    ],
  },
  {
    name: "TypeScript",
    lines: [
      'import { OmniaVoice } from "@omnia-voice/voice-api/server";',
      'import agentFile from "./agent.json";',
      "",
      "const omnia = new OmniaVoice();",
      "await omnia.agents.upsert(agentFile.id, {",
      "  name: agentFile.name,",
      "  definition: agentFile.definition,",
      "});",
    ],
  },
];

export function CodeTabs() {
  const { t } = useI18n();
  const [active, setActive] = useState(codePaths[0].name);
  const path = codePaths.find((c) => c.name === active) ?? codePaths[0];
  const text = path.lines.join("\n");
  return (
    <div className="w-full overflow-hidden rounded-md border border-[color:var(--ov-line-strong)] bg-[color:var(--ov-field)] text-left">
      <div className="flex items-center justify-between gap-2 border-b border-[color:var(--ov-line)] py-1 pl-1.5 pr-1">
        <div role="tablist" aria-label={t("mcpConnect.buildOnTheApi")} className="flex min-w-0 gap-1 overflow-x-auto">
          {codePaths.map((c) => (
            <button
              key={c.name}
              role="tab"
              type="button"
              aria-selected={c.name === active}
              onClick={() => setActive(c.name)}
              className={`h-8 shrink-0 whitespace-nowrap rounded-md px-2.5 text-[13px] transition-colors sm:px-3 sm:text-[14px] ${
                c.name === active
                  ? "bg-[color:var(--ov-ground)] text-[color:var(--ov-text)]"
                  : "text-[color:var(--ov-muted)] hover:text-[color:var(--ov-text)]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <CopyButton text={text} label={t("mcpConnect.copyTheExample", { name: path.name })} />
      </div>
      <pre className="m-0 min-h-[12.5rem] overflow-x-auto rounded-none bg-transparent p-4 font-mono text-[13px] leading-[1.7] text-[color:var(--ov-text-soft)]">
        <code>{text}</code>
      </pre>
    </div>
  );
}
