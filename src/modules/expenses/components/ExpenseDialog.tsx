import { useEffect, useMemo, useState } from 'react';
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { Loader2 } from 'lucide-react';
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
import { fetchCatFact } from '../lib/catFacts';
import { expenseCategories } from '../lib/expenses';
import { expenseSchema } from '../lib/schema';
import type { CatFactResult, ExpenseDialogMode, ExpenseFormValues } from '../lib/types';

type ExpenseFormInput = z.input<typeof expenseSchema>;

type ExpenseDialogProps = {
  mode: ExpenseDialogMode;
  onClose: () => void;
  onSubmit: (values: ExpenseFormValues) => void;
};

const emptyValues: ExpenseFormValues = {
  itemName: '',
  category: 'Food',
  amount: 0,
};

export function ExpenseDialog({ mode, onClose, onSubmit }: ExpenseDialogProps) {
  const isOpen = mode.kind !== 'closed';
  const [catFact, setCatFact] = useState<CatFactResult>({
    status: 'loading',
    fact: 'Fetching a cat fact...',
  });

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

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    reset(defaultValues);

    const controller = new AbortController();
    void fetchCatFact(controller.signal).then((result) => {
      setCatFact(result);
    });

    return () => controller.abort();
  }, [defaultValues, isOpen, reset]);

  if (!isOpen) {
    return null;
  }

  const title = mode.kind === 'edit' ? 'Edit Expense' : 'Expense Detail';

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent aria-describedby="expense-dialog-description">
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
          {catFact.status === 'loading' ? (
            <Loader2 className="mt-0.5 size-4 shrink-0 animate-spin" aria-hidden="true" />
          ) : null}
          <p className="mb-1 text-xs font-bold text-muted-foreground uppercase">
            Random cat fact
          </p>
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
