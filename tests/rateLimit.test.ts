import { afterEach, describe, expect, it, vi } from 'vitest';
import { createRateLimiter } from '../server/lib/rateLimit';

afterEach(() => {
  vi.useRealTimers();
});

describe('createRateLimiter', () => {
  it('allows up to the maximum inside a window', () => {
    const check = createRateLimiter({ windowMs: 60_000, max: 3 });

    expect(check('a').allowed).toBe(true);
    expect(check('a').allowed).toBe(true);
    expect(check('a')).toMatchObject({ allowed: true, remaining: 0 });
  });

  it('blocks once the window is exhausted and reports a retry delay', () => {
    const check = createRateLimiter({ windowMs: 60_000, max: 2 });
    check('a');
    check('a');

    const blocked = check('a');
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
    expect(blocked.retryAfterSeconds).toBeLessThanOrEqual(60);
  });

  it('tracks keys independently', () => {
    const check = createRateLimiter({ windowMs: 60_000, max: 1 });
    check('a');

    expect(check('a').allowed).toBe(false);
    expect(check('b').allowed).toBe(true);
  });

  it('starts a fresh window after the previous one expires', () => {
    vi.useFakeTimers();
    const check = createRateLimiter({ windowMs: 10_000, max: 1 });

    expect(check('a').allowed).toBe(true);
    expect(check('a').allowed).toBe(false);

    vi.advanceTimersByTime(10_001);
    expect(check('a').allowed).toBe(true);
  });
});
