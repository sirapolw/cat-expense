import type {
  CategorySummary,
  Expense,
  ExpenseCategory,
  ExpenseFormValues,
  SortDirection,
  SortKey,
} from './types';

export const expenseCategories = ['Food', 'Furniture', 'Accessory'] as const;

export const seededExpenses: Expense[] = [
  createExpense(
    {
      itemName: 'Tuna tasting flight',
      category: 'Food',
      amount: 38.5,
    },
    '2026-06-22T09:00:00.000Z',
  ),
  createExpense(
    {
      itemName: 'Window perch upgrade',
      category: 'Furniture',
      amount: 74,
    },
    '2026-06-23T11:30:00.000Z',
  ),
  createExpense(
    {
      itemName: 'Bell collar',
      category: 'Accessory',
      amount: 18.25,
    },
    '2026-06-24T14:10:00.000Z',
  ),
];

export function createExpense(
  values: ExpenseFormValues,
  timestamp = new Date().toISOString(),
): Expense {
  return {
    id: globalThis.crypto?.randomUUID?.() ?? `${timestamp}-${Math.random()}`,
    itemName: values.itemName.trim(),
    category: values.category,
    amount: roundMoney(values.amount),
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function duplicateExpense(expense: Expense): Expense {
  return createExpense({
    itemName: `${expense.itemName} copy`,
    category: expense.category,
    amount: expense.amount,
  });
}

export function summarizeByCategory(expenses: Expense[]): CategorySummary[] {
  return expenseCategories.map((category) => {
    const categoryExpenses = expenses.filter(
      (expense) => expense.category === category,
    );

    return {
      category,
      count: categoryExpenses.length,
      total: roundMoney(
        categoryExpenses.reduce((sum, expense) => sum + expense.amount, 0),
      ),
    };
  });
}

export function getHighlightedCategoryNames(expenses: Expense[]): ExpenseCategory[] {
  const summaries = summarizeByCategory(expenses).filter(
    (summary) => summary.total > 0,
  );
  const highestSpend = Math.max(0, ...summaries.map((summary) => summary.total));

  return summaries
    .filter((summary) => summary.total === highestSpend)
    .map((summary) => summary.category);
}

export function getTotalSpend(expenses: Expense[]): number {
  return roundMoney(expenses.reduce((sum, expense) => sum + expense.amount, 0));
}

export function sortExpenses(
  expenses: Expense[],
  sortKey: SortKey,
  direction: SortDirection,
): Expense[] {
  const sorted = [...expenses].sort((left, right) => {
    if (sortKey === 'amount') {
      return left.amount - right.amount;
    }

    return String(left[sortKey]).localeCompare(String(right[sortKey]), undefined, {
      numeric: true,
      sensitivity: 'base',
    });
  });

  return direction === 'asc' ? sorted : sorted.reverse();
}

function roundMoney(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}
