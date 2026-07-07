import type { AxiosInstance } from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { fetchCatFact } from './catFacts';

describe('fetchCatFact', () => {
  it('returns an API fact when available', async () => {
    const client = {
      get: vi.fn().mockResolvedValue({
        data: { fact: 'Cats are excellent auditors.' },
      }),
    } as unknown as AxiosInstance;

    await expect(fetchCatFact(undefined, client)).resolves.toEqual({
      status: 'ready',
      fact: 'Cats are excellent auditors.',
    });
  });

  it('uses a fallback fact when the API fails', async () => {
    const client = {
      get: vi.fn().mockRejectedValue(new Error('offline')),
    } as unknown as AxiosInstance;
    const result = await fetchCatFact(undefined, client);

    expect(result.status).toBe('fallback');
    expect(result.fact.length).toBeGreaterThan(10);
  });
});
