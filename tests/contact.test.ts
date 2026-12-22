import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { handleContact } from '../server/routes/contact';
import { createRequest, createResponse, nextIp } from './helpers/mockHttp';

const valid = {
  name: 'Achieng Otieno',
  email: 'achieng@example.com',
  subject: 'Collaboration on an assistant',
  message: 'We are building a voice assistant for campus services and would like to talk.',
};

const envKeys = [
  'CONTACT_WEBHOOK_URL',
  'CONTACT_PROVIDER_API_KEY',
  'CONTACT_FROM_EMAIL',
  'CONTACT_TO_EMAIL',
];

beforeEach(() => {
  for (const key of envKeys) delete process.env[key];
});

afterEach(() => {
  vi.unstubAllGlobals();
  for (const key of envKeys) delete process.env[key];
});

async function post(body: unknown, ip = nextIp()) {
  const { response, captured } = createResponse();
  await handleContact(createRequest({ body, ip }), response);
  return captured;
}

describe('handleContact', () => {
  it('rejects anything that is not a POST', async () => {
    const { response, captured } = createResponse();
    await handleContact(createRequest({ method: 'GET', ip: nextIp() }), response);

    expect(captured.status).toBe(405);
    expect(captured.body).toMatchObject({ code: 'method_not_allowed' });
  });

  it('returns field errors for invalid input and never reports success', async () => {
    const captured = await post({ name: 'A', email: 'not-an-email', subject: 'Hi', message: 'short' });

    expect(captured.status).toBe(400);
    expect(captured.body).toMatchObject({ code: 'validation_error' });
    const body = captured.body as { fields: Record<string, string> };
    expect(Object.keys(body.fields).sort()).toEqual(['email', 'message', 'name', 'subject']);
  });

  it('rejects a filled honeypot without calling any provider', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const captured = await post({ ...valid, website: 'https://spam.example' });

    expect(captured.status).toBe(400);
    expect(captured.body).toMatchObject({ code: 'invalid_request' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('is honest when no delivery provider is configured', async () => {
    const captured = await post(valid);

    expect(captured.status).toBe(503);
    expect(captured.body).toMatchObject({ code: 'not_configured' });
    expect((captured.body as { email: string }).email).toMatch(/@/);
    expect(captured.body).not.toHaveProperty('ok');
  });

  it('reports success only after the webhook accepts the message', async () => {
    process.env.CONTACT_WEBHOOK_URL = 'https://hooks.example.com/contact';
    const fetchMock = vi.fn(async () => new Response(null, { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const captured = await post(valid);

    expect(captured.status).toBe(200);
    expect(captured.body).toMatchObject({ ok: true, provider: 'webhook' });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(init.method).toBe('POST');
    expect(JSON.parse(String(init.body))).toMatchObject({ name: valid.name, email: valid.email });
  });

  it('reports a delivery failure instead of a false success', async () => {
    process.env.CONTACT_WEBHOOK_URL = 'https://hooks.example.com/contact';
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('nope', { status: 500 })),
    );

    const captured = await post(valid);

    expect(captured.status).toBe(502);
    expect(captured.body).toMatchObject({ code: 'delivery_failed' });
    expect(captured.body).not.toHaveProperty('ok');
  });

  it('rate limits a single address', async () => {
    const ip = nextIp();
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const captured = await post(valid, ip);
      expect(captured.status).toBe(503);
    }

    const blocked = await post(valid, ip);
    expect(blocked.status).toBe(429);
    expect(blocked.body).toMatchObject({ code: 'rate_limited' });
  });
});
