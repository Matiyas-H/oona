---
name: omnia-voice
description: Build, test and deploy voice AI agents on Omnia Voice (phone and web calls, 50+ languages) through Omnia's hosted MCP server or its REST API. Use when asked to create a voice agent, put an agent on a phone number, place or review calls, or run outbound campaigns with Omnia Voice.
---

# Omnia Voice

Omnia Voice runs voice AI agents that answer and place phone calls, talk to
visitors on a website, act in the caller's systems mid-call and hand callers to
a person. Full documentation: https://guide.omnia-voice.com (index:
https://guide.omnia-voice.com/llms.txt).

## Connect

Prefer the hosted MCP server:

- URL: `https://mcp.omnia-voice.com`
- Sign-in: OAuth through the Omnia dashboard. There is no API key to copy.
- The user grants what you may do: read, change agents, or place calls and
  spend credits.
- Without signing in, `https://mcp.omnia-voice.com/docs` answers documentation
  questions only.

Without MCP, use the REST API at `https://api.omnia-voice.com/api/v1` (Voice
API agents, calls, campaigns and webhooks under `/api/v2`), authenticating
every request with an `X-API-Key` header. Agents can also be kept as files and
pushed with the CLI: https://guide.omnia-voice.com/voice-api/build-in-code

## The build loop

1. **Ask what the agent is for**: who calls, what it should do, which
   languages, which of the user's systems it needs.
2. **Build it**: search the models for the language, find a voice, write the
   agent definition, connect the user's tools, and validate before saving.
3. **Test it**: run scripted or simulated conversations against the agent with
   its tools mocked. Fix what fails and run them again.
4. **Hand over the final test**: let the user talk to the agent themselves.
   Only when they are happy, put it on their phone number.
5. **Improve it**: read real call reports and transcripts and suggest changes.

## Rules

- Calls and campaigns cost money and reach real people. They always run in two
  steps: show the user a preview, then place them only with the confirmation
  token the preview returns, after the user agrees.
- Never put credentials in an agent definition; use the tool credential store
  (https://guide.omnia-voice.com/tools/authentication).
- Respect calling hours for outbound calls and campaigns.

## What agents can do

- Answer inbound calls and place outbound calls; run campaigns that call a list
  from one number, a few at a time, with retries and a calling window.
- Get through phone menus and recognise voicemail.
- Work on the user's own numbers: Twilio, Telnyx, Plivo, any SIP trunk or PBX,
  Amazon Connect or Genesys. Omnia does not sell numbers.
- Transfer a caller cold, or warm with a briefing to the colleague first.
- Call the user's APIs mid-call, capture details, and drive a web app.
- Answer from the user's documents (corpora).
- Speak 50+ languages, with particular depth in English and the Nordic
  languages.
- Run on a realtime speech-to-speech model (Omnia Speech, Gemini Live,
  GPT-Live, GPT Realtime), or as a cascade of a chosen speech-to-text,
  language model and voice, with up to three backups each. Tools, numbers,
  campaigns and call logs stay the same in either mode.
- For cascade agents, over 100 models run on Omnia
  with no provider account; 63 more providers work with the user's own
  account. List them live with
  `GET /api/v2/catalog/providers/omnia/models?kind=stt|llm|tts`.

## Links

- Supported models: https://guide.omnia-voice.com/voice-api/supported-models
- Models and voices: https://guide.omnia-voice.com/voice-api/models-and-voices
- Calls: https://guide.omnia-voice.com/voice-api/calls
- Campaigns: https://guide.omnia-voice.com/voice-api/campaigns
- Call transfers: https://guide.omnia-voice.com/telephony/transfers
- Phone numbers and carriers: https://guide.omnia-voice.com/voice-api/phone-numbers
- Webhooks: https://guide.omnia-voice.com/voice-api/webhooks
- Pricing: https://www.omnia-voice.com/pricing
