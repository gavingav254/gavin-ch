import { getClientIp, readJsonBody, sendJson, type ApiRequest, type ApiResponse } from '../lib/http';
import { createRateLimiter } from '../lib/rateLimit';
import { hasErrors, validateContact, type ContactInput } from '../../src/utils/contactValidation';
import { profile } from '../../src/data/profile';

const limiter = createRateLimiter({ windowMs: 10 * 60_000, max: 5 });
const REQUEST_TIMEOUT_MS = 15_000;

function asText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function buildMessageBody(input: ContactInput): string {
  return `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`;
}

export async function handleContact(request: ApiRequest, response: ApiResponse): Promise<void> {
  if (request.method !== 'POST') {
    sendJson(response, 405, { code: 'method_not_allowed', message: 'Use POST.' });
    return;
  }

  const limit = limiter(getClientIp(request));
  if (!limit.allowed) {
    sendJson(response, 429, {
      code: 'rate_limited',
      message: `Too many messages from this address. Try again in ${limit.retryAfterSeconds} seconds.`,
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

  // Honeypot: a hidden field only a script would fill in.
  if (asText(payload.website).length > 0) {
    sendJson(response, 400, { code: 'invalid_request', message: 'The message could not be sent.' });
    return;
  }

  const input: ContactInput = {
    name: asText(payload.name),
    email: asText(payload.email),
    subject: asText(payload.subject),
    message: asText(payload.message),
  };

  const errors = validateContact(input);
  if (hasErrors(errors)) {
    sendJson(response, 400, {
      code: 'validation_error',
      message: 'Please check the highlighted fields.',
      fields: errors,
    });
    return;
  }

  const to = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  const providerKey = process.env.CONTACT_PROVIDER_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();

  try {
    if (webhookUrl) {
      const delivered = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...input, to, source: profile.siteUrl }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!delivered.ok) throw new Error('webhook_failed');
      sendJson(response, 200, { ok: true, provider: 'webhook' });
      return;
    }

    if (providerKey && from) {
      const delivered = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${providerKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: input.email,
          subject: `[Portfolio] ${input.subject}`,
          text: buildMessageBody(input),
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!delivered.ok) throw new Error('email_failed');
      sendJson(response, 200, { ok: true, provider: 'email' });
      return;
    }

    sendJson(response, 503, {
      code: 'not_configured',
      message:
        'The contact form is not connected to a delivery provider on this deployment yet. Please use the email link instead.',
      email: to,
    });
  } catch {
    sendJson(response, 502, {
      code: 'delivery_failed',
      message: 'The message could not be delivered. Please try again, or use the email link.',
      email: to,
    });
  }
}
