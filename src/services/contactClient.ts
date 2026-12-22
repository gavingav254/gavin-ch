import type { ContactErrors, ContactInput } from '@/utils/contactValidation';

export type ContactResult =
  | { ok: true; provider: string }
  | { ok: false; status: number; code: string; message: string; fields?: ContactErrors; email?: string };

export async function submitContact(payload: ContactInput & { website: string }): Promise<ContactResult> {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => null)) as
      | { ok?: boolean; provider?: string; code?: string; message?: string; fields?: ContactErrors; email?: string }
      | null;

    if (response.ok && data?.ok) {
      return { ok: true, provider: data.provider ?? 'unknown' };
    }

    return {
      ok: false,
      status: response.status,
      code: data?.code ?? 'error',
      message: data?.message ?? 'The message could not be sent. Please try again.',
      fields: data?.fields,
      email: data?.email,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      code: 'network',
      message: 'The message could not be sent. Check your connection and try again.',
    };
  }
}
