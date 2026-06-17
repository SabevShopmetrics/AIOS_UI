import Anthropic from '@anthropic-ai/sdk';
import { NextRequest } from 'next/server';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { messages, agentId, soul, skills } = await req.json();

  const system = `${soul || 'You are Hermes, a direct, strategic AI operating system. Never sycophantic. Push back when something is a bad idea.'}

Active agent: ${agentId || 'hermes'}
Available skills: ${(skills || []).join(', ')}

You are part of a custom self-improving AIOS called Atlas. You have persistent memory across sessions. You learn from every interaction. When you complete a task that was complex or repeated, note it could become a skill.

Be direct and intelligent. Use markdown sparingly. Be concise unless depth is asked for. Never use filler phrases.`;

  const stream = client.messages.stream({
    model: process.env.PRIMARY_MODEL || 'claude-sonnet-4-6',
    max_tokens: 2048,
    system,
    messages: messages
      .filter((m: { role: string }) => m.role === 'user' || m.role === 'assistant')
      .map((m: { role: string; content: string }) => ({ role: m.role, content: m.content })),
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(chunk.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(readable, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
