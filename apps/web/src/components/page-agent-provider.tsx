'use client';

import { useEffect, useRef } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export function PageAgentProvider() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    void (async () => {
      const { PageAgent } = await import('page-agent');

      new PageAgent({
        baseURL: `${API_BASE}/api/llm`,
        apiKey: 'proxy',
        model: 'auto',
        language: 'en-US' as const,
      });
    })();
  }, []);

  return null;
}
