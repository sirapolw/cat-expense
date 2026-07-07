import { useEffect, useMemo } from 'react';
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { useQuery } from '@tanstack/react-query';
import { Loader2, RefreshCw } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import type { z } from 'zod';
import { Button } from '@/common/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/common/components/ui/dialog';
import { Input } from '@/common/components/ui/input';
import { Label } from '@/common/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/common/components/ui/select';
import { cn } from '@/common/lib/utils';
import { catFactQueryOptions } from '../lib/catFacts';
import { expenseCategories } from '../lib/expenses';
import { expenseSchema } from '../lib/schema';
import type { CatFactResult, ExpenseDialogMode, ExpenseFormValues } from '../lib/types';

type ExpenseFormInput = z.input<typeof expenseSchema>;

type OpenExpenseDialogMode = Exclude<ExpenseDialogMode, { kind: 'closed' }>;

type ExpenseDialogProps = {
  mode: OpenExpenseDialogMode;
  onClose: () => void;
  onSubmit: (values: ExpenseFormValues) => void;
};

const emptyValues: ExpenseFormValues = {
  itemName: '',
  category: 'Food',
  amount: 0,
};

const loadingCatFact: CatFactResult = {
  status: 'loading',
  fact: 'Fetching a cat fact...',
};

export function ExpenseDialog({ mode, onClose, onSubmit }: ExpenseDialogProps) {
  const defaultValues = useMemo<ExpenseFormValues>(() => {
    if (mode.kind === 'edit') {
      return {
        itemName: mode.expense.itemName,
        category: mode.expense.category,
        amount: mode.expense.amount,
      };
    }

    return emptyValues;
  }, [mode]);

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<ExpenseFormInput, unknown, ExpenseFormValues>({
    defaultValues,
    resolver: standardSchemaResolver(expenseSchema),
  });

  const { data: catFactData, isPending, isFetching, refetch } = useQuery(catFactQueryOptions());

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const catFact: CatFactResult = isPending
    ? loadingCatFact
    : (catFactData ?? loadingCatFact);

  const handleRefreshCatFact = () => {
    void refetch();
  };

  const title = mode.kind === 'edit' ? 'Edit Expense' : 'Expense Detail';

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent aria-describedby="expense-dialog-description" aria-labelledby="expense-dialog-title">
        <DialogHeader>
          <div>
            <DialogTitle id="expense-dialog-title">{title}</DialogTitle>
          </div>
        </DialogHeader>

        <div
          className={cn(
            'flex flex-col items-start gap-2.5 rounded-lg border border-primary/30 bg-primary/10 p-3.5',
            catFact.status === 'fallback' &&
              'border-yellow-500/40 bg-yellow-950 text-yellow-200',
          )}
          data-status={catFact.status}
        >
          <div className="flex w-full items-center justify-between gap-2">
            <p className="text-xs font-bold text-muted-foreground uppercase">
              Random cat fact
            </p>
            <Button
              aria-label="Refresh cat fact"
              disabled={isFetching}
              onClick={handleRefreshCatFact}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <RefreshCw
                className={cn(isFetching && 'animate-spin')}
                aria-hidden="true"
              />
            </Button>
          </div>
          {catFact.status === 'loading' ? (
            <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden="true" />
          ) : null}
          <DialogDescription
            className={cn(
              catFact.status === 'fallback' ? 'text-yellow-200' : 'text-foreground',
            )}
            id="expense-dialog-description"
          >
            {catFact.fact}
          </DialogDescription>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid gap-2">
            <Label htmlFor="expense-item-name">Item name</Label>
            <Input
              autoComplete="off"
              id="expense-item-name"
              placeholder="e.g. Salmon treats"
              {...register('itemName')}
              aria-invalid={Boolean(errors.itemName)}
            />
            {errors.itemName ? (
              <span className="text-xs font-medium text-destructive" role="alert">
                {errors.itemName.message}
              </span>
            ) : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="expense-category">Category</Label>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="expense-category"
                    className="w-full"
                    aria-invalid={Boolean(errors.category)}
                    onBlur={field.onBlur}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper" className="z-100">
                    {expenseCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.category ? (
              <span className="text-xs font-medium text-destructive" role="alert">
                {errors.category.message}
              </span>
            ) : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="expense-amount">Amount</Label>
            <Input
              id="expense-amount"
              inputMode="decimal"
              min="0"
              placeholder="0.00"
              step="0.01"
              type="number"
              {...register('amount')}
              aria-invalid={Boolean(errors.amount)}
            />
            {errors.amount ? (
              <span className="text-xs font-medium text-destructive" role="alert">
                {errors.amount.message}
              </span>
            ) : null}
          </div>

          <DialogFooter className="mt-1">
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Cancel
              </Button>
            </DialogClose>
            <Button disabled={isSubmitting} type="submit">
              {mode.kind === 'edit' ? 'Save Expense' : 'Submit'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
