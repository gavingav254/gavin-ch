import { getClientIp, readJsonBody, sendJson, type ApiRequest, type ApiResponse } from '../lib/http';
import { createRateLimiter } from '../lib/rateLimit';
import { buildSystemInstruction } from '../lib/portfolioContext';

const DEFAULT_MODEL = 'gemini-2.5-flash';
const MAX_MESSAGES = 8;
const MAX_MESSAGE_LENGTH = 1000;
const REQUEST_TIMEOUT_MS = 20_000;

const limiter = createRateLimiter({ windowMs: 60_000, max: 8 });

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

/** Accepts a short, strictly alternating conversation that ends with a visitor question. */
function sanitizeMessages(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_MESSAGES) return null;

  const messages: ChatMessage[] = [];
  let expected: ChatMessage['role'] = 'user';

  for (const item of input) {
    if (!item || typeof item !== 'object') return null;
    const { role, content } = item as Record<string, unknown>;

    if (role !== 'user' && role !== 'assistant') return null;
    if (role !== expected) return null;
    if (typeof content !== 'string') return null;

    const trimmed = content.trim();
    if (trimmed.length === 0 || trimmed.length > MAX_MESSAGE_LENGTH) return null;

    messages.push({ role, content: trimmed });
    expected = expected === 'user' ? 'assistant' : 'user';
  }

  if (messages[messages.length - 1]?.role !== 'user') return null;
  return messages;
}

function extractReply(data: unknown): string {
  if (!data || typeof data !== 'object') return '';
  const candidates = (data as { candidates?: unknown }).candidates;
  if (!Array.isArray(candidates) || candidates.length === 0) return '';

  const parts = (candidates[0] as { content?: { parts?: unknown } })?.content?.parts;
  if (!Array.isArray(parts)) return '';

  return parts
    .map((part) => (part as { text?: unknown }).text)
    .filter((text): text is string => typeof text === 'string')
    .join('')
    .trim();
}

export async function handleAssistant(request: ApiRequest, response: ApiResponse): Promise<void> {
  if (request.method !== 'POST') {
    sendJson(response, 405, { code: 'method_not_allowed', message: 'Use POST.' });
    return;
  }

  const limit = limiter(getClientIp(request));
  if (!limit.allowed) {
    sendJson(response, 429, {
      code: 'rate_limited',
      message: `Too many questions. Try again in ${limit.retryAfterSeconds} seconds.`,
    });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    sendJson(response, 503, {
      code: 'not_configured',
      message: 'The assistant is not configured on this deployment.',
    });
    return;
  }

  let body: unknown;
  try {
    body = await readJsonBody(request);
  } catch {
    sendJson(response, 413, { code: 'payload_too_large', message: 'That message is too large.' });
    return;
  }

  const payload = body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  const messages = sanitizeMessages(payload.messages);

  if (!messages) {
    sendJson(response, 400, {
      code: 'invalid_request',
      message: 'Send a short conversation that ends with a question.',
    });
    return;
  }

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent`;

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: buildSystemInstruction() }] },
        contents: messages.map((message) => ({
          role: message.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: message.content }],
        })),
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 500,
          topP: 0.9,
        },
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!upstream.ok) {
      sendJson(response, 502, {
        code: 'upstream_error',
        message: 'The assistant could not answer right now. Please try again.',
      });
      return;
    }

    const reply = extractReply(await upstream.json());
    if (!reply) {
      sendJson(response, 502, {
        code: 'empty_response',
        message: 'The assistant returned an empty answer. Please try again.',
      });
      return;
    }

    sendJson(response, 200, { reply, model });
  } catch {
    sendJson(response, 502, {
      code: 'upstream_error',
      message: 'The assistant could not be reached. Please try again.',
    });
  }
}
