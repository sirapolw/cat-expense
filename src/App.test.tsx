import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderApp } from './test/render-app';

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ fact: 'Cats remember good UX.' }),
    }),
  );
  vi.stubGlobal('crypto', {
    randomUUID: vi.fn(() => `id-${Math.random()}`),
  });
});

describe('App', () => {
  it('opens expenses as the first and default navigation tab', () => {
    renderApp('/expenses');

    const navigation = screen.getByRole('navigation', { name: /primary/i });
    const tabs = within(navigation).getAllByRole('link');

    expect(tabs[0]).toHaveTextContent('Expenses');
    expect(tabs[1]).toHaveTextContent('Settings');
    expect(tabs[0]).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('heading', { name: /^expenses$/i })).toBeVisible();
  });

  it('navigates to settings', async () => {
    const user = userEvent.setup();
    renderApp('/expenses');

    const navigation = screen.getByRole('navigation', { name: /primary/i });
    await user.click(within(navigation).getByRole('link', { name: /^settings$/i }));

    expect(screen.getByRole('heading', { name: /^settings$/i })).toBeVisible();
    expect(screen.getByRole('button', { name: /seed test data/i })).toBeVisible();
  });

  it('adds, highlights, and deletes an expense', async () => {
    const user = userEvent.setup();
    renderApp('/expenses');

    await user.click(screen.getByRole('button', { name: /add expense/i }));
    expect(await screen.findByText('Cats remember good UX.')).toBeInTheDocument();

    const dialog = screen.getByRole('dialog');
    await user.type(within(dialog).getByLabelText(/item name/i), 'Premium kibble');
    await user.clear(within(dialog).getByLabelText(/amount/i));
    await user.type(within(dialog).getByLabelText(/amount/i), '250');
    await user.click(screen.getByRole('button', { name: /submit/i }));

    const row = screen.getByRole('row', { name: /premium kibble food \$250/i });
    expect(row).toHaveAttribute('data-highlighted', 'true');

    await user.click(
      within(row).getByRole('checkbox', { name: /select premium kibble/i }),
    );
    await user.click(screen.getByRole('button', { name: /delete expense/i }));

    expect(screen.queryByText('Premium kibble')).not.toBeInTheDocument();
  });

  it('seeds test data from settings', async () => {
    const user = userEvent.setup();
    renderApp('/settings');

    await user.click(screen.getByRole('button', { name: /seed test data/i }));
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: /^seed data$/i }));

    expect(screen.getByRole('heading', { name: /^expenses$/i })).toBeVisible();
    expect(screen.getByText('Tuna tasting flight')).toBeVisible();
    expect(screen.getByText('Window perch upgrade')).toBeVisible();
  });

  it('validates required dialog fields', async () => {
    const user = userEvent.setup();
    renderApp('/expenses');

    await user.click(screen.getByRole('button', { name: /add expense/i }));
    const dialog = screen.getByRole('dialog');
    await user.clear(within(dialog).getByLabelText(/amount/i));
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(
      await within(dialog).findByText(/use at least 2 characters/i),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(/enter a valid amount|amount must be greater/i),
    ).toBeInTheDocument();
  });
});
