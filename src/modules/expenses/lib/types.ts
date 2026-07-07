import type { expenseCategories } from './expenses';

export type ExpenseCategory = (typeof expenseCategories)[number];

export type Expense = {
  id: string;
  itemName: string;
  category: ExpenseCategory;
  amount: number;
  createdAt: string;
  updatedAt: string;
};

export type ExpenseFormValues = {
  itemName: string;
  category: ExpenseCategory;
  amount: number;
};

export type CategorySummary = {
  category: ExpenseCategory;
  total: number;
  count: number;
};

export type SortKey = 'createdAt' | 'itemName' | 'category' | 'amount';

export type SortDirection = 'asc' | 'desc';

export type ExpenseDialogMode =
  | { kind: 'closed' }
  | { kind: 'add' }
  | { kind: 'edit'; expense: Expense };

export type CatFactResult =
  | { status: 'loading'; fact: string }
  | { status: 'ready'; fact: string }
  | { status: 'fallback'; fact: string };
