# DevStash

A developer knowledge hub for snippets, commands, prompts, notes, files, images, links and custom types.

## Context Files

Read the following to get the full context of the project:

- @context/project-overview.md
- @context/coding-standards.md
- @context/ai-interaction.md
- @context/current-feature.md

## Commands

- **Dev server**: `npm run dev` (runs on http://localhost:3000)
- **Build**: `npm run build`
- **Production server**: `npm run start`
- **Lint**: `npm run lint`

**IMPORTANT:** Do not add Claude to any commit messages

## Stack
- Next.js 16.2.4, React 19, Tailwind CSS v4, TypeScript
- App code: `src/app/`
- No test framework configured

## Config Files
- `next.config.ts` - Next.js config
- `postcss.config.mjs` - Tailwind v4 via @tailwindcss/postcss
- `eslint.config.mjs` - ESLint 9 flat config