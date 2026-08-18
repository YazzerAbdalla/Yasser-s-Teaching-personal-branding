# TESTING.md — Testing

## Status

**No automated tests exist.**

- No test framework is installed (no Vitest, Jest, Playwright, React Testing Library, etc. in `package.json`).
- No test files (`*.test.*`, `*.spec.*`) exist in the repository.
- `package.json` has no `test` script.

## What Verification Currently Exists

The only automated gate is the production build:

```bash
pnpm build
```

This runs the TypeScript compiler (`tsc --noEmit`, strict mode) and then Vite's production bundler. A passing build catches type errors and import/asset problems but does **not** exercise runtime behavior.

## Suggested Approach if Tests Are Added

Based on the stack, a reasonable starting point would be:

- **Vitest** + **@testing-library/react** + **@testing-library/jest-dom** for unit/component tests.
- Add a `test` script to `package.json`.
- Prioritize the stateful/interactive pieces: the booking form validation and success flow, `SiteContext` persistence + `t()` fallback behavior, FAQ accordion open/close, journey scroll-active logic, and Nav burger/theme/lang toggles.
- Keep the reduced-motion path in mind for any animation-related assertions.

This is a proposal, not an existing project decision.