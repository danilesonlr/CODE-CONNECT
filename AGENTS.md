# AI Agent Instructions

## Project overview
- Root repository is a monorepo with two main workspaces:
  - `apps/api` — NestJS backend written in TypeScript
  - `apps/web` — React + Vite frontend written in JavaScript/JSX
- Use `pnpm` in this repository because root scripts and workspace conventions rely on it.

## Recommended commands
- Root-level monorepo:
  - `pnpm dev` — run both `web` and `api` in parallel
  - `pnpm build` — build both workspaces
  - `pnpm lint` — lint both workspaces
  - `pnpm test` — run tests for both workspaces
- App-specific:
  - `pnpm --filter api dev`
  - `pnpm --filter api build`
  - `pnpm --filter api lint`
  - `pnpm --filter api test`
  - `pnpm --filter web dev`
  - `pnpm --filter web build`
  - `pnpm --filter web lint`
  - `pnpm --filter web test`

## Codebase structure
- `apps/api/src` — NestJS controllers, modules, services, and bootstrap code
- `apps/web/src` — React application entrypoint, components, styles, and assets
- `apps/web/index.html` — frontend HTML shell
- `apps/api/nest-cli.json` and `tsconfig.*.json` — NestJS project configuration

## Agent behavior
- Prefer root `pnpm` scripts for cross-workspace tasks.
- Keep frontend and backend changes isolated unless a feature explicitly spans both apps.
- Do not modify generated or starter boilerplate unless necessary for a real feature.
- Use app-level README docs for details rather than duplicating them:
  - `apps/api/README.md`
  - `apps/web/README.md`

## Useful notes
- `apps/web` is a Vite React app using JSX, not TypeScript.
- `apps/api` is a NestJS TypeScript app; follow Nest module/controller/service patterns.
- There is a `package-lock.json` at root, but the active workspace package management is `pnpm`.

## Frontend conventions
- Use atomic design for UI structure: `atoms`, `molecules`, `organisms`, `pages`, etc.
- Prefer Tailwind CSS for styling and utility-driven layout.
- Every component should include at least one test covering its essential rendering or interaction.
- Keep component tests focused on user-facing behavior rather than implementation details.

## Backend conventions
- Follow RESTful API principles for `apps/api`:
  - Design resources with clear nouns and use standard HTTP verbs (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).
  - Return appropriate status codes and consistent JSON response shapes.
  - Keep controllers thin and place business logic in services.
- Prefer predictable, resource-oriented routes and avoid RPC-style endpoint names.

## Git conventions
- Use Conventional Commits for both frontend and backend work.
- Prefer commit messages like `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, etc.

## When working on tasks
- Validate changes with the appropriate workspace command first:
  - backend work: `pnpm --filter api test` or `pnpm --filter api lint`
  - frontend work: `pnpm --filter web test` or `pnpm --filter web lint`
- For full-project verification, use `pnpm build` and `pnpm test` at the root.
