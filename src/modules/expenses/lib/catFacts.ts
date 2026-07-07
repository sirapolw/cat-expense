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

export async function fetchCatFact(
  signal?: AbortSignal,
  fetcher: typeof fetch = fetch,
): Promise<CatFactResult> {
  try {
    const response = await fetcher('https://catfact.ninja/fact', { signal });

    if (!response.ok) {
      throw new Error(`Cat fact request failed with ${response.status}`);
    }

    const data = (await response.json()) as CatFactApiResponse;
    const fact = data.fact?.trim();

    if (!fact) {
      throw new Error('Cat fact response was empty');
    }

    return { status: 'ready', fact };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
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
