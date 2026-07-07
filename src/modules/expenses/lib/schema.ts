import { z } from 'zod';
import { expenseCategories } from './expenses';

export const expenseSchema = z.object({
  itemName: z
    .string()
    .trim()
    .min(2, 'Use at least 2 characters.')
    .max(80, 'Keep item names under 80 characters.'),
  category: z.enum(expenseCategories, { error: 'Choose a category.' }),
  amount: z.coerce
    .number({ error: 'Enter a valid amount.' })
    .positive('Amount must be greater than 0.')
    .max(100_000, 'Amount looks too high for a temporary tracker.')
    .multipleOf(0.01, 'Use dollars and cents only.'),
});
