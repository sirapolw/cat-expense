import { expenseSchema } from './schema';
import { seededExpenses } from './expenses';
import type { Expense } from './types';

const storageKey = 'cat-expense:v1';

type StoredExpensePayload = {
  version: 1;
  expenses: Expense[];
};

export function loadExpenses(storage: Storage = window.localStorage): Expense[] {
  try {
    const rawValue = storage.getItem(storageKey);

    if (!rawValue) {
      return [];
    }

    const parsed = JSON.parse(rawValue) as StoredExpensePayload;

    if (parsed.version !== 1 || !Array.isArray(parsed.expenses)) {
      return [];
    }

    return parsed.expenses.filter(isValidStoredExpense);
  } catch {
    return [];
  }
}

export function saveExpenses(
  expenses: Expense[],
  storage: Storage = window.localStorage,
): void {
  const payload: StoredExpensePayload = {
    version: 1,
    expenses,
  };

  storage.setItem(storageKey, JSON.stringify(payload));
}

export function seedTestExpenses(storage: Storage = window.localStorage): Expense[] {
  saveExpenses(seededExpenses, storage);
  return seededExpenses;
}

function isValidStoredExpense(expense: Expense): boolean {
  const parsed = expenseSchema.safeParse(expense);

  return (
    parsed.success &&
    typeof expense.id === 'string' &&
    typeof expense.createdAt === 'string' &&
    typeof expense.updatedAt === 'string'
  );
}
