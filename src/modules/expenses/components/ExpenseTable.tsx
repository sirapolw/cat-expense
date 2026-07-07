import { Copy, Edit3 } from 'lucide-react';
import { Button } from '@/common/components/ui/button';
import { Card } from '@/common/components/ui/card';
import { Checkbox } from '@/common/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/common/components/ui/table';
import { cn } from '@/common/lib/utils';
import type { Expense, ExpenseCategory } from '../lib/types';

type ExpenseTableProps = {
  expenses: Expense[];
  highlightedCategories: ExpenseCategory[];
  selectedIds: Set<string>;
  onDuplicate: (expense: Expense) => void;
  onEdit: (expense: Expense) => void;
  onSelectionChange: (nextIds: Set<string>) => void;
};

export function ExpenseTable({
  expenses,
  highlightedCategories,
  selectedIds,
  onDuplicate,
  onEdit,
  onSelectionChange,
}: ExpenseTableProps) {
  const allSelected =
    expenses.length > 0 && expenses.every((expense) => selectedIds.has(expense.id));
  const someSelected = expenses.some((expense) => selectedIds.has(expense.id));

  const toggleAll = () => {
    if (allSelected) {
      onSelectionChange(new Set());
      return;
    }

    onSelectionChange(new Set(expenses.map((expense) => expense.id)));
  };

  const toggleOne = (expenseId: string) => {
    const nextIds = new Set(selectedIds);

    if (nextIds.has(expenseId)) {
      nextIds.delete(expenseId);
    } else {
      nextIds.add(expenseId);
    }

    onSelectionChange(nextIds);
  };

  if (expenses.length === 0) {
    return (
      <Card className="p-9 text-center" aria-live="polite">
        <h2 className="mb-2 text-lg font-semibold">No expenses yet</h2>
        <p className="text-sm text-muted-foreground">
          Add the first cat expense to start tracking category totals.
        </p>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden py-0" aria-label="Cat expenses" role="region">
      <Table className="min-w-[760px]">
        <TableCaption className="sr-only">
          Cat expenses and top CATegory highlights
        </TableCaption>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead scope="col">
              <div className="flex items-center gap-2">
                <Checkbox
                  aria-label={
                    allSelected ? 'Uncheck all expenses' : 'Check all expenses'
                  }
                  checked={someSelected && !allSelected ? 'indeterminate' : allSelected}
                  onCheckedChange={toggleAll}
                />
                <span>All</span>
              </div>
            </TableHead>
            <TableHead scope="col">Item name</TableHead>
            <TableHead scope="col">Category</TableHead>
            <TableHead scope="col">Amount</TableHead>
            <TableHead scope="col">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {expenses.map((expense) => {
            const isHighlighted = highlightedCategories.includes(expense.category);

            return (
              <TableRow
                className={cn(
                  isHighlighted &&
                    'bg-primary/15 hover:bg-primary/20',
                )}
                data-highlighted={isHighlighted}
                key={expense.id}
              >
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${expense.itemName}`}
                    checked={selectedIds.has(expense.id)}
                    onCheckedChange={() => toggleOne(expense.id)}
                  />
                </TableCell>
                <TableHead
                  className="bg-transparent text-sm font-semibold text-foreground normal-case"
                  scope="row"
                >
                  {expense.itemName}
                </TableHead>
                <TableCell className="text-muted-foreground">
                  {expense.category}
                </TableCell>
                <TableCell className="font-medium">
                  {formatCurrency(expense.amount)}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button
                      aria-label={`Edit ${expense.itemName}`}
                      className={cn(
                        isHighlighted &&
                          'border-primary/30 bg-primary/10 hover:bg-primary/20',
                      )}
                      onClick={() => onEdit(expense)}
                      size="icon"
                      type="button"
                      variant="secondary"
                    >
                      <Edit3 className="size-4" aria-hidden="true" />
                    </Button>
                    <Button
                      aria-label={`Duplicate ${expense.itemName}`}
                      className={cn(
                        isHighlighted &&
                          'border-primary/30 bg-primary/10 hover:bg-primary/20',
                      )}
                      onClick={() => onDuplicate(expense)}
                      size="icon"
                      type="button"
                      variant="secondary"
                    >
                      <Copy className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Card>
  );
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amount);
}
