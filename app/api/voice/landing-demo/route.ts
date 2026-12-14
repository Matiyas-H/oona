import { NextResponse } from 'next/server';

import { redesignGreeting, redesignPrompt, redesignTools } from '@/lib/luna-redesign';

export const dynamic = 'force-dynamic';

// Luna, the voice agent on every page. Her prompt, tools and greeting live in
// lib/luna-redesign.ts; this route only opens the call.
export async function POST() {
  try {
    const voiceApiKey = process.env.OMNIA_VOICE_API_KEY;

    if (!voiceApiKey) {
      return NextResponse.json(
        { error: 'Voice service not configured' },
        { status: 500 }
      );
    }

    // Create a WebSocket call for the landing page voice control demo using inline endpoint
    const response = await fetch('https://dashboard.omnia-voice.com/api/v1/calls/inline', {
      method: 'POST',
      headers: {
        'X-API-Key': voiceApiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        systemPrompt: redesignPrompt,
        voice: "4fed8c41-bb30-45d6-bf65-47aa0b326523",
        language: "en",
        greeting: redesignGreeting,
        firstSpeaker: "agent",
        temperature: 0.3,
        maxDuration: 300,
        connectionType: 'websocket',
        websocket: {
          inputSampleRate: 16000,
          outputSampleRate: 16000,
          codec: 'pcm',
        },
        selectedTools: redesignTools,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Voice API error:', response.status, errorText);

      return NextResponse.json(
        { error: 'Failed to create demo call' },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json({
      callId: data.id,
      websocketUrl: data.websocketUrl,
    });
  } catch (error) {
    console.error('Landing demo call error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
