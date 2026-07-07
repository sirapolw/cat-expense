import { queryOptions, type QueryFunctionContext } from '@tanstack/react-query';
import axios, { isAxiosError, type AxiosInstance } from 'axios';
import type { CatFactResult } from './types';

const fallbackFacts = [
  'Cats can rotate their ears independently to scan a room like tiny radar dishes.',
  'A slow blink from a cat is often a sign of trust.',
  'Most cats walk by moving both right feet, then both left feet.',
  'Cats spend a large part of the day grooming to regulate scent and temperature.',
];

type CatFactApiResponse = {
  fact?: string;
};

export type CatFactData = Exclude<CatFactResult, { status: 'loading' }>;

export const catFactQueryKey = ['cat-fact'] as const;

export function catFactQueryOptions() {
  return queryOptions<CatFactData, Error, CatFactData, typeof catFactQueryKey>({
    queryKey: catFactQueryKey,
    queryFn: ({ signal }: QueryFunctionContext<typeof catFactQueryKey>) =>
      fetchCatFact(signal),
    staleTime: 0,
  });
}

export async function fetchCatFact(
  signal?: AbortSignal,
  client: AxiosInstance = axios,
): Promise<CatFactData> {
  try {
    const { data } = await client.get<CatFactApiResponse>('https://catfact.ninja/fact', {
      signal,
    });
    const fact = data.fact?.trim();

    if (!fact) {
      throw new Error('Cat fact response was empty');
    }

    return { status: 'ready', fact };
  } catch (error) {
    if (
      (error instanceof DOMException && error.name === 'AbortError') ||
      isAxiosError(error) && error.code === 'ERR_CANCELED'
    ) {
      throw error;
    }

    return { status: 'fallback', fact: getFallbackFact() };
  }
}

function getFallbackFact() {
  return (
    fallbackFacts[Math.floor(Math.random() * fallbackFacts.length)] ?? fallbackFacts[0]
  );
}
