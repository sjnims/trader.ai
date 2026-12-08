<!-- bmad:context -->
<!-- Verified 2026-12-07 against ced3f29. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## trader.ai

Open-source platform for agentic investment-strategy research and backtesting, and for human-approved, rules-based algorithmic trading. Next.js App Router, TypeScript, Postgres through Drizzle, better-auth, shadcn/ui; pnpm. Decided but not built yet: brokerage through Alpaca, market data from Alpha Vantage and Tiingo. Planning documents live in `_bmad-output/`.

## Policy

- Never put an LLM in the execution path of an approved strategy: agents research and backtest, approved rules run deterministically.
- Never let an unapproved strategy trade live: research and backtesting use Alpaca paper trading until a human approves the strategy.
- Never hardcode Alpaca, Alpha Vantage or Tiingo credentials or settings, or assume the maintainer's accounts: others run this app, so each provider is configured in the UI.
- All UI meets WCAG 2.2 AA. Give each new page an axe scan in `e2e/`, modelled on `e2e/home.spec.ts`.
- Never push to `main`; branch and open a PR. It squash-merges once `ci`, `pr-title` and CodeQL pass on an up-to-date branch.
- Title every PR as a Conventional Commit: the title becomes the squash commit subject.
- Never hand-edit `.agents/skills/`, `.claude/skills/` (symlinks into it), `_bmad/scripts/` or `_bmad/method/scripts/`: vendored BMad files. Customise through `_bmad/custom/` with the `bmad-customize` skill.

## Where things are

- Exclude `.agents/skills/` and `.claude/skills/` from code searches: they are nearly 90% of tracked files.

## Running and verifying

- Use Node 26, as CI does, and the pnpm version `packageManager` pins. Never npm, yarn or bun.
- Typecheck with `pnpm typecheck`, never bare `tsc`: `next typegen` must first generate the route types such as `LayoutProps`.
- Tests need Chromium: on a fresh machine run `pnpm exec playwright install chromium` before `pnpm test --run` or `pnpm test:e2e`.
- Run `pnpm format` before committing: CI's `format:check` covers every file, Markdown included, and no hook formats for you.
- Schema change: edit `db/schema.ts`, run `pnpm exec drizzle-kit generate` then `pnpm exec drizzle-kit migrate`, and commit the new files in `drizzle/`. Never `drizzle-kit push`, and never hand-edit `drizzle/meta/`.

## Conventions that differ from defaults

- Name tests by environment: `*.test.ts` runs in Node with no DOM, `*.test.tsx` runs in real Chromium. Write component tests with `vitest-browser-react` and `page` from `vitest/browser`; there is no jsdom or Testing Library.
- Compose UI with Base UI (`@base-ui/react`), not Radix: use the `render` prop, never `asChild`. Add components with `pnpm exec shadcn add <name>`.
- Adding a text-on-background token pair to `app/globals.css`, or changing the destructive tint in `components/ui/button.tsx`? Update `pairs` or `modes` in `app/globals.contrast.test.ts`, which hardcodes both.

<!-- /bmad:context -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
