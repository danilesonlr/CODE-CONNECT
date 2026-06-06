# Agent Guide for CODE-CONNECT

This file provides essential context to help agents work effectively in this repository. It focuses on information that an agent would likely miss without explicit guidance.

## Repository Overview

- This appears to be a monorepo for "CODE-CONNECT" with multiple projects (like `code-llm` and `code-tutor`)
- The primary focus seems to be AI-enhanced coding tools using LLMs (Large Language Models)
- Structure includes:
  - `code-llm/`: Core LLM functionality
  - `code-tutor/`: Educational or tutoring features

## Key Development Commands

To run tests: `npm test`
To run linting: `npm run lint`
To run formatting: `npm run format`

## Project-specific Details

### `code-llm` package
- Located at `/home/trl-vl/desenvolvimento/ia/engenharia-de-software-com-ia/CODE-CONNECT/packages/code-llm`
- Core models and LLM integration components
- Uses `@typescript-eslint/eslint-plugin` for linting

### `code-tutor` package
- Located at `/home/trl-vl/desenvolvimento/ia/engenharia-de-software-com-ia/CODE-CONNECT/packages/code-tutor`
- Educational features related to coding instruction
- Depends on `code-llm` as core functionality

## Key Architecture Notes

1. Uses a monorepo structure with Lerna or similar tooling
2. TypeScript is used extensively for type checking and linting
3. Linting and formatting are enforced via ESLint + Prettier
4. Tests are run using Jest

## File Structure Navigation

If working in this repo, navigate to:
- `packages/code-llm/` for core AI components
- `packages/code-tutor/` for educational features
- `test/` or `__tests__/` folders for tests