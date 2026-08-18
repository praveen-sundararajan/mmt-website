# mmt-website

Marketing website for **MMT — Modern Managed Technology**, built with
[Vite](https://vite.dev), [React](https://react.dev), TypeScript, and
[Tailwind CSS](https://tailwindcss.com).

## Requirements

- Node.js 22+
- npm 10+

## Getting started

```bash
npm ci        # install dependencies (uses package-lock.json)
npm run dev   # start the dev server at http://localhost:5173
```

## Available scripts

| Command             | Description                                        |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server with hot-module reload.  |
| `npm run build`     | Type-check and build the production bundle to `dist/`. |
| `npm run preview`   | Preview the production build at http://localhost:4173. |
| `npm run lint`      | Run ESLint over the project.                       |
| `npm run typecheck` | Run the TypeScript compiler with no emit.          |

## Project structure

```
src/
  components/   Reusable UI sections (Navbar, Hero, Features, Stats, Waitlist, Footer)
  data.ts       Static content for features and metrics
  App.tsx       Page composition
  main.tsx      React entry point
  index.css     Tailwind theme and global styles
```

## Cloud Agent environment

This repository ships a [Cursor Cloud Agent](https://cursor.com/docs/cloud-agent/setup)
environment in `.cursor/environment.json`. It installs dependencies with
`npm ci` and runs the dev server as a background terminal so agents can preview
changes immediately.
