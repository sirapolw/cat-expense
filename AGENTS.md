# AGENTS.md

## Required Shell Convention

Follow the workspace RTK rule from `/Users/sirapolwareechuensuk/.codex/RTK.md`: prefix shell commands with `rtk`.

Examples:

```bash
rtk pnpm test
rtk pnpm lint
rtk git status
```

## Project Standards

- Use React + TypeScript with strict types. Avoid `any`; model domain data explicitly.
- Follow the feature-based structure: shared UI belongs in `src/common`, application
  configuration belongs in `src/config`, and feature code belongs in
  `src/modules/<feature>`.
- Import shadcn primitives from `@/common/components/ui/*` before creating
  feature-local controls. Generate components against the root `components.json`.
- Preserve shadcn preset `b3RFlmobq` (`radix-vega`, RTL enabled). Add or refresh
  primitives with `rtk pnpm dlx shadcn@latest add <component>` rather
  than hand-editing registry component implementations.
- Use Tailwind utilities and semantic theme tokens from `src/styles/globals.css`; do
  not introduce raw theme values inside feature components.
- Route screens through `src/config/router` and expose feature screens from each
  module's `index.ts`; do not import feature internals into unrelated modules.
- Use React Hook Form + Zod for form validation and coercion.
- Keep state updates immutable and test pure business logic separately from UI.
- Preserve accessibility: semantic buttons, labeled inputs, keyboard-operable dialogs, and useful status text.
- Prefer small, composable components and colocated tests when behavior is non-trivial.
- Do not introduce server dependencies; this is a client-only app.
- Maintain local persistence compatibility by versioning stored payloads.

## Verification Before Handoff

Run the strongest feasible checks before claiming completion:

```bash
rtk pnpm typecheck
rtk pnpm lint
rtk pnpm test
rtk pnpm build
rtk pnpm e2e
```

If a check cannot run locally, document the exact command and failure reason.

## AI Collaboration Notes

- Start from the product requirements in `README.md` and the expense behaviors in
  `src/modules/expenses/lib`.
- Keep global UI changes conservative; user-facing polish is welcome when it supports the core workflows.
- Keep the Expenses route first and preserve `/` as a redirect to `/expenses` unless
  product requirements explicitly change the default destination.
- Add or update tests for any change to category highlighting, persistence, form validation, selection, or sorting.
- Avoid generated churn in lockfiles or snapshots unless dependencies or expected output changed.
