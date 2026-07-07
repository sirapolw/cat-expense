import { useEffect, useMemo, useState } from 'react';
import { ArrowDownAZ, ArrowUpAZ, Plus, Trash2, WifiOff } from 'lucide-react';
import { Button } from '@/common/components/ui/button';
import { Card, CardContent } from '@/common/components/ui/card';
import { Label } from '@/common/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/common/components/ui/select';
import { cn } from '@/common/lib/utils';
import { ExpenseDialog } from '../components/ExpenseDialog';
import { ExpenseTable } from '../components/ExpenseTable';
import {
  createExpense,
  duplicateExpense,
  expenseCategories,
  getHighlightedCategoryNames,
  sortExpenses,
  summarizeByCategory,
} from '../lib/expenses';
import { loadExpenses, saveExpenses } from '../lib/storage';
import type {
  Expense,
  ExpenseDialogMode,
  ExpenseFormValues,
  SortDirection,
  SortKey,
} from '../lib/types';

export function ExpensesScreen() {
  const [expenses, setExpenses] = useState<Expense[]>(() => loadExpenses());
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [dialogMode, setDialogMode] = useState<ExpenseDialogMode>({ kind: 'closed' });
  const [sortKey, setSortKey] = useState<SortKey>('createdAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const sortedExpenses = useMemo(
    () => sortExpenses(expenses, sortKey, sortDirection),
    [expenses, sortDirection, sortKey],
  );

  const categorySummaries = useMemo(() => summarizeByCategory(expenses), [expenses]);
  const highlightedCategories = useMemo(
    () => getHighlightedCategoryNames(expenses),
    [expenses],
  );
  const selectedCount = selectedIds.size;

  const handleSubmitExpense = (values: ExpenseFormValues) => {
    if (dialogMode.kind === 'edit') {
      setExpenses((current) =>
        current.map((expense) =>
          expense.id === dialogMode.expense.id
            ? {
                ...expense,
                ...values,
                amount: Number(values.amount),
                updatedAt: new Date().toISOString(),
              }
            : expense,
        ),
      );
    } else {
      setExpenses((current) => [createExpense(values), ...current]);
    }

    setDialogMode({ kind: 'closed' });
  };

  const handleDeleteSelected = () => {
    setExpenses((current) => current.filter((expense) => !selectedIds.has(expense.id)));
    setSelectedIds(new Set());
  };

  const handleDuplicate = (expense: Expense) => {
    setExpenses((current) => [duplicateExpense(expense), ...current]);
  };

  const handleSortChange = (nextKey: SortKey) => {
    if (nextKey === sortKey) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'));
      return;
    }

    setSortKey(nextKey);
    setSortDirection(nextKey === 'amount' ? 'desc' : 'asc');
  };

  return (
    <main className="mx-auto grid min-h-[calc(100vh-65px)] max-w-[1180px] gap-5 px-5 py-7 max-md:px-3 max-md:py-4">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" id="page-title">
            Expenses
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track spending by category and highlight top CATegories.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Expense actions">
          <Button onClick={() => setDialogMode({ kind: 'add' })}>
            <Plus className="size-4" aria-hidden="true" />
            Add Expense
          </Button>
          <Button
            disabled={selectedCount === 0}
            onClick={handleDeleteSelected}
            variant="destructive"
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete Expense
          </Button>
        </div>
      </header>

      <section
        className="grid grid-cols-3 gap-3 max-md:grid-cols-1"
        aria-label="Category totals"
      >
        {expenseCategories.map((category) => {
          const summary = categorySummaries.find((item) => item.category === category);
          const isTop = highlightedCategories.includes(category);

          return (
            <Card
              className={cn(
                'py-0 transition-colors',
                isTop && 'bg-primary/15 ring-primary/50',
              )}
              data-top={isTop}
              key={category}
            >
              <CardContent className="p-4">
                <span className="mb-2 block text-xs font-semibold text-muted-foreground">
                  {category}
                </span>
                <strong className="block text-xl leading-tight font-semibold">
                  {formatCurrency(summary?.total ?? 0)}
                </strong>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <Card className="py-0" aria-label="Table controls" role="region">
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <WifiOff className="size-4" aria-hidden="true" />
            Cat facts gracefully fall back when offline.
          </div>
          <div className="ml-auto flex items-center gap-2 max-sm:ml-0 max-sm:w-full">
            <Label className="shrink-0" htmlFor="expense-sort">
              Sort by
            </Label>
            <Select
              value={sortKey}
              onValueChange={(value) => handleSortChange(value as SortKey)}
            >
              <SelectTrigger className="h-10 min-w-36" id="expense-sort">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectItem value="createdAt">Newest</SelectItem>
                <SelectItem value="itemName">Name</SelectItem>
                <SelectItem value="category">Category</SelectItem>
                <SelectItem value="amount">Amount</SelectItem>
              </SelectContent>
            </Select>
            <Button
              aria-label={sortDirection === 'asc' ? 'Ascending' : 'Descending'}
              onClick={() => handleSortChange(sortKey)}
              variant="secondary"
            >
              {sortDirection === 'asc' ? (
                <ArrowDownAZ className="size-4" aria-hidden="true" />
              ) : (
                <ArrowUpAZ className="size-4" aria-hidden="true" />
              )}
              <span className="max-sm:sr-only">
                {sortDirection === 'asc' ? 'Ascending' : 'Descending'}
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <ExpenseTable
        expenses={sortedExpenses}
        highlightedCategories={highlightedCategories}
        selectedIds={selectedIds}
        onEdit={(expense) => setDialogMode({ kind: 'edit', expense })}
        onDuplicate={handleDuplicate}
        onSelectionChange={setSelectedIds}
      />

      {dialogMode.kind !== 'closed' ? (
        <ExpenseDialog
          mode={dialogMode}
          onClose={() => setDialogMode({ kind: 'closed' })}
          onSubmit={handleSubmitExpense}
        />
      ) : null}
    </main>
  );
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amount);
}
