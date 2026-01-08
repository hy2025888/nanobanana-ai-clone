# Repository Guidelines

This repo is a **Next.js (App Router)** + **TypeScript** frontend using **Tailwind CSS** and **shadcn/ui** components.

## Project Structure

- `app/`: Next.js routes, layouts, and global styles (`app/layout.tsx`, `app/page.tsx`, `app/globals.css`).
- `components/`: App-specific components (e.g. `components/image-uploader.tsx`) and UI primitives in `components/ui/`.
- `hooks/`: Reusable React hooks (naming: `use-*.ts`, exports: `useThing`).
- `lib/`: Shared utilities (notably `lib/utils.ts`).
- `public/`: Static assets served as-is (images, icons).
- `styles/`: Additional global CSS (currently `styles/globals.css`).

Imports generally use the `@/` alias (see `tsconfig.json` and `components.json`).

## Build, Test, and Development Commands

Use `pnpm` (lockfile: `pnpm-lock.yaml`):

- `pnpm install`: Install dependencies.
- `pnpm dev`: Run the app locally with hot reload.
- `pnpm build`: Production build.
- `pnpm start`: Run the production server (after `pnpm build`).
- `pnpm lint`: Lint the repo (requires ESLint tooling/config to be present).

## Coding Style & Naming Conventions

- Language: TypeScript + React (`.ts`, `.tsx`).
- Indentation: 2 spaces; follow the existing no-semicolon style in TS/TSX.
- Naming: React components `PascalCase`; hooks `useThing`; files typically `kebab-case.tsx`.
- Next.js: Prefer Server Components by default; add `"use client"` only when needed.

## Testing Guidelines

No automated test suite is currently configured (no `test` script). If you add tests, prefer co-located `*.test.ts(x)` or `__tests__/` near the feature and include a `pnpm test` script in `package.json`.

## Commit & Pull Request Guidelines

This workspace does not include a `.git` history, so conventions can’t be inferred. Use **Conventional Commits** (`feat:`, `fix:`, `chore:`) and keep PRs small:

- Describe the user-visible change and link issues.
- Include screenshots/GIFs for UI changes.
- Note any config/env requirements (use `.env.local`; never commit secrets).
