import { describe, expect, it, vi } from 'vitest';
import { fetchCatFact } from './catFacts';

describe('fetchCatFact', () => {
  it('returns an API fact when available', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ fact: 'Cats are excellent auditors.' }),
    });

    await expect(fetchCatFact(undefined, fetcher)).resolves.toEqual({
      status: 'ready',
      fact: 'Cats are excellent auditors.',
    });
  });

  it('uses a fallback fact when the API fails', async () => {
    const fetcher = vi.fn().mockRejectedValue(new Error('offline'));
    const result = await fetchCatFact(undefined, fetcher);

    expect(result.status).toBe('fallback');
    expect(result.fact.length).toBeGreaterThan(10);
  });
});
