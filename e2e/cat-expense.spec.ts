import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://catfact.ninja/fact', async (route) => {
    await route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({ fact: 'Cats inspect every receipt.' }),
    });
  });

  await page.goto('/');
  await expect(page).toHaveURL(/\/expenses$/);
  const navigation = page.getByRole('navigation', { name: /primary/i });
  await expect(navigation.getByRole('link').first()).toHaveText('Expenses');
  await expect(navigation.getByRole('link', { name: 'Settings' })).toBeVisible();
  await expect(navigation.getByRole('link', { name: 'Expenses' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await page.evaluate(() => window.localStorage.clear());
  await page.reload();
});

test('tracks expenses, highlights tied top categories, and deletes selected rows', async ({
  page,
}) => {
  await addExpense(page, 'Salmon bites', 'Food', '50');
  await addExpense(page, 'Compact cat tree', 'Furniture', '50');

  await expect(page.getByText('Cats inspect every receipt.')).toBeHidden();
  await expect(
    page.getByRole('row', { name: /salmon bites food \$50/i }),
  ).toHaveAttribute('data-highlighted', 'true');
  await expect(
    page.getByRole('row', { name: /compact cat tree furniture \$50/i }),
  ).toHaveAttribute('data-highlighted', 'true');

  await page.getByLabel('Select Salmon bites').click();
  await page.getByRole('button', { name: /delete expense/i }).click();

  await expect(page.getByText('Salmon bites')).toBeHidden();
  await expect(page.getByText('Compact cat tree')).toBeVisible();
});

test('navigates to settings and back to expenses', async ({ page }) => {
  await page.getByRole('link', { name: 'Settings' }).click();
  await expect(page).toHaveURL(/\/settings$/);
  await expect(page.getByRole('heading', { name: /^settings$/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /seed test data/i })).toBeVisible();

  await page.getByRole('link', { name: 'Expenses' }).click();
  await expect(page).toHaveURL(/\/expenses$/);
  await expect(page.getByRole('heading', { name: /^expenses$/i })).toBeVisible();
});

test('edits and duplicates a single expense', async ({ page }) => {
  await addExpense(page, 'Laser pointer', 'Accessory', '12.50');

  await page.getByRole('button', { name: /edit laser pointer/i }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('textbox', { name: /item name/i }).fill('Rechargeable laser');
  await dialog.getByRole('button', { name: /save expense/i }).click();

  await expect(page.getByText('Rechargeable laser')).toBeVisible();
  await page.getByRole('button', { name: /duplicate rechargeable laser/i }).click();
  await expect(page.getByText('Rechargeable laser copy')).toBeVisible();
});

async function addExpense(
  page: Page,
  itemName: string,
  category: string,
  amount: string,
) {
  await page.getByRole('button', { name: /add expense/i }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('Cats inspect every receipt.')).toBeVisible();
  await dialog.getByRole('textbox', { name: /item name/i }).fill(itemName);
  await dialog.getByRole('combobox', { name: /category/i }).click();
  await page.getByRole('option', { name: category, exact: true }).click();
  await dialog.getByRole('spinbutton', { name: /amount/i }).fill(amount);
  await dialog.getByRole('button', { name: /submit/i }).click();
}
