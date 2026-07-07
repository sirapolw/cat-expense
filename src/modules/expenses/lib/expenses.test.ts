import { describe, expect, it, vi } from 'vitest';
import {
  createExpense,
  getHighlightedCategoryNames,
  getTotalSpend,
  sortExpenses,
  summarizeByCategory,
} from './expenses';
import type { Expense } from './types';

vi.stubGlobal('crypto', {
  randomUUID: vi.fn(() => 'expense-id'),
});

describe('expense domain logic', () => {
  it('summarizes category totals and full spend', () => {
    const expenses = [
      expense('Food', 12.25),
      expense('Food', 7.75),
      expense('Furniture', 20),
    ];

    expect(getTotalSpend(expenses)).toBe(40);
    expect(summarizeByCategory(expenses)).toEqual([
      { category: 'Food', count: 2, total: 20 },
      { category: 'Furniture', count: 1, total: 20 },
      { category: 'Accessory', count: 0, total: 0 },
    ]);
  });

  it('highlights every tied top spending category', () => {
    const expenses = [
      expense('Food', 20),
      expense('Furniture', 20),
      expense('Accessory', 8),
    ];

    expect(getHighlightedCategoryNames(expenses)).toEqual(['Food', 'Furniture']);
  });

  it('does not highlight zero-spend empty categories', () => {
    expect(getHighlightedCategoryNames([])).toEqual([]);
  });

  it('sorts by amount and name', () => {
    const expenses = [
      { ...expense('Food', 5), itemName: 'Zebra snack' },
      { ...expense('Furniture', 20), itemName: 'Bed' },
    ];

    expect(sortExpenses(expenses, 'amount', 'desc')[0]?.amount).toBe(20);
    expect(sortExpenses(expenses, 'itemName', 'asc')[0]?.itemName).toBe('Bed');
  });

  it('normalizes created values', () => {
    expect(
      createExpense({
        itemName: '  Cat grass  ',
        category: 'Food',
        amount: 9.999,
      }),
    ).toMatchObject({
      id: 'expense-id',
      itemName: 'Cat grass',
      amount: 10,
    });
  });
});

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
