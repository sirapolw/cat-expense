# Cat Expense

A client-only React + TypeScript app for tracking cat-related expenses. It satisfies the EarnIn Cat Expense requirements and adds persistent storage, edit/duplicate flows, sorting, select-all deletion, accessibility-minded UI, offline-tolerant cat facts, and automated checks.

## Tech Stack

- React, TypeScript, Vite
- React Router with an app shell and route-owned screens
- Tailwind CSS v4 with preset-generated semantic design tokens
- Radix-based shadcn UI primitives under the app's common boundary
- React Hook Form + Zod for dialog validation
- Vitest + Testing Library for unit/component tests
- Playwright for desktop and mobile E2E coverage
- ESLint flat config, jsx-a11y, Prettier, strict TypeScript

## Scripts

```bash
pnpm install
pnpm dev
pnpm validate
```

`pnpm validate` runs typecheck, lint, unit tests, production build, and E2E tests.

## Architecture

The repository follows a feature-based modular pattern with a local common UI layer:

```text
src/
  common/components/          App shell and shared components
  common/components/ui/       Registry-generated shadcn primitives
  common/lib/                 Shared component utilities
  config/router/              App routes and default redirects
  modules/expenses/           Expense UI, domain logic, and tests
  styles/globals.css          Preset theme and Tailwind entry point
```

`/` redirects to `/expenses`, which is the first and default navigation tab. Keep
feature-specific code inside its module and expose screens through the module's
`index.ts` public entry point.

Shared controls are imported from `@/common/components/ui/*`. Add or refresh
components through the root `components.json`; do not copy primitives into feature
modules.

The workspace was initialized from preset `b3RFlmobq` with the Radix base, Vite
monorepo template, RTL support, and pointer cursors. Add another primitive with:

```bash
pnpm dlx shadcn@latest add <component>
```

## Product Coverage

- Add expenses with mandatory item name, category, and amount.
- Fetches a random cat fact each time the expense dialog opens.
- Falls back to friendly local facts when offline or when the API fails.
- Deletes one or more selected expenses.
- Highlights every row whose category belongs to the highest total spend, including ties.
- Includes select all, edit, duplicate, sorting, responsive layout, and local persistence.
