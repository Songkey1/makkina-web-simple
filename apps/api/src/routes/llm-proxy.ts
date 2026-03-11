import { Hono } from 'hono';
import { env } from '../env.js';

export const llmProxyRouter = new Hono();

function getUpstreamConfig(): {
  url: string;
  headers: Record<string, string>;
  defaultModel: string;
} {
  if (env.OPENAI_API_KEY && env.OPENAI_API_KEY !== 'placeholder') {
    return {
      url: 'https://api.openai.com/v1/chat/completions',
      headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}` },
      defaultModel: 'gpt-4o-mini',
    };
  }

  return {
    url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    headers: { Authorization: `Bearer ${env.GOOGLE_GENERATIVE_AI_API_KEY}` },
    defaultModel: 'gemini-2.0-flash',
  };
}

llmProxyRouter.post('/chat/completions', async (c) => {
  const body = await c.req.json();
  const upstream = getUpstreamConfig();

  const response = await fetch(upstream.url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...upstream.headers,
    },
    body: JSON.stringify({
      model: body.model ?? upstream.defaultModel,
      messages: body.messages,
      temperature: body.temperature,
      max_tokens: body.max_tokens,
      stream: body.stream ?? false,
    }),
  });

  if (body.stream) {
    if (!response.body) {
      return c.json({ error: 'Stream unavailable' }, 502);
    }

    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  }

  const data: unknown = await response.json();
  return c.json(data, response.ok ? 200 : 502);
});
