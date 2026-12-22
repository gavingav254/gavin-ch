export interface AssistantMessage {
  role: 'user' | 'assistant';
  content: string;
}

export type AssistantReply =
  | { ok: true; reply: string }
  | { ok: false; code: string; message: string };

export async function askAssistant(messages: AssistantMessage[]): Promise<AssistantReply> {
  try {
    const response = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
    });

    const data = (await response.json().catch(() => null)) as
      | { reply?: unknown; code?: string; message?: string }
      | null;

    if (response.ok && typeof data?.reply === 'string' && data.reply.length > 0) {
      return { ok: true, reply: data.reply };
    }

    return {
      ok: false,
      code: data?.code ?? 'error',
      message: data?.message ?? 'The assistant is unavailable right now.',
    };
  } catch {
    return {
      ok: false,
      code: 'network',
      message: 'The assistant could not be reached. Check your connection and try again.',
    };
  }
}
