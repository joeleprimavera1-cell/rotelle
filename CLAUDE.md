# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server (Next.js)
- `npm run build` - Production build
- `npm run lint` - Run ESLint

No test framework is configured yet.

## Architecture

This is **Rotella.com**, an Italian marketplace for skating equipment built with Next.js 15 (App Router), React 19, TypeScript (strict), and Tailwind CSS 3.

### Data Layer

There is no backend or database. All data comes from mock constants in `lib/constants.ts` (MOCK_PRODUCTS, MOCK_USERS, CATEGORIES, COMMUNITY_POSTS). Types are defined in `lib/types.ts`.

### Routing

All pages use the same layout pattern: `<Header />` + page content + `<Footer />`. Pages at `/product/[id]`, `/post`, and `/profile/[id]` are client components (`"use client"`). The homepage and `/marketplace` are server components.

### Styling

- Colors use CSS custom properties (HSL values without `hsl()` wrapper) defined in `app/globals.css`, consumed via `hsl(var(--name))` in Tailwind config
- Dark mode: `class` strategy in Tailwind config, `.dark` selector in globals.css
- Font: Lexend loaded via `next/font/google`, applied through `--font-lexend` CSS variable
- Icons: Google Material Symbols Outlined via CDN link in `app/layout.tsx` `<head>`. Use `<span className="material-symbols-outlined">icon_name</span>`. Add `filled-icon` class for filled variant.
- shadcn/ui is configured (`components.json`). Add components with `npx shadcn@latest add <component>`. Path alias: `@/components/ui/`
- `cn()` utility from `lib/utils.ts` for merging Tailwind classes

### Workflow

- **Autonomia**: Non chiedere approvazione o opinioni. Procedi autonomamente con le modifiche e le implementazioni che ritieni opportune per raggiungere gli obiettivi del progetto. Crea documenti di progetto solo se lo ritieni strettamente necessario per funzionalità molto complesse.
- **Aggiornamento PRD**: Dopo aver completato con successo una funzionalità, aggiorna il file `prd-rotella-marketplace-pattinaggio.md` mettendo la spunta `[x]` sugli acceptance criteria corrispondenti.

### Conventions

- Path alias: `@/*` maps to project root
- Language: Italian for all user-facing text (UI labels, descriptions, metadata)
- `lang="it"` on the `<html>` element
- Max content width: `max-w-[1280px]` (or `max-w-[1440px]` for marketplace)
- Remote images allowed from `picsum.photos` and `upload.wikimedia.org` (configured in `next.config.ts`)
- PRD with all user stories is at `prd-rotella-marketplace-pattinaggio.md`
