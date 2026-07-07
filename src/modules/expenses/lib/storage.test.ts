import { describe, expect, it } from 'vitest';
import { loadExpenses, saveExpenses, seedTestExpenses } from './storage';
import type { Expense } from './types';

describe('expense storage', () => {
  it('persists and reloads versioned expenses', () => {
    const storage = new MemoryStorage();
    const expenses = [expense('Food', 14.5)];

    saveExpenses(expenses, storage);

    expect(loadExpenses(storage)).toEqual(expenses);
  });

  it('returns an empty list when storage is missing or invalid', () => {
    expect(loadExpenses(new MemoryStorage())).toEqual([]);

    const storage = new MemoryStorage();
    storage.setItem('cat-expense:v1', '{not valid json');

    expect(loadExpenses(storage)).toEqual([]);
  });

  it('seeds sample expenses into storage', () => {
    const storage = new MemoryStorage();
    const seeded = seedTestExpenses(storage);

    expect(seeded.length).toBe(3);
    expect(loadExpenses(storage)).toEqual(seeded);
  });
});

class MemoryStorage implements Storage {
  private readonly values = new Map<string, string>();

  get length() {
    return this.values.size;
  }

  clear() {
    this.values.clear();
  }

  getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  key(index: number) {
    return Array.from(this.values.keys())[index] ?? null;
  }

  removeItem(key: string) {
    this.values.delete(key);
  }

  setItem(key: string, value: string) {
    this.values.set(key, value);
  }
}

function expense(category: Expense['category'], amount: number): Expense {
  return {
    id: `${category}-${amount}`,
    itemName: `${category} item`,
    category,
    amount,
    createdAt: '2026-06-25T00:00:00.000Z',
    updatedAt: '2026-06-25T00:00:00.000Z',
  };
}
