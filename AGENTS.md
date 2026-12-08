# @nocoo/next-ai

Multi-provider AI SDK wrapper (Anthropic / OpenAI-compatible) with React settings UI for Next.js, Vite, and vinext.
Docs: [README](README.md) · [Docs Index](docs/README.md) · [Integration](docs/integration.md) · [Examples & E2E](docs/examples/01-examples-e2e.md) · [Retrospective](Retrospective.md)

## Commands & Pitfalls

- Example E2E (`L4`): run `bun run build` at root, then in `examples/next-app` (`:3100`) or `examples/vite-app` (`:5173`, mock `:5174`) run `bun run test:e2e`.
- Clean example reinstalls: incremental Bun `file:../../` installs in `examples/*` can hit `ENOENT`; move `node_modules` aside for a fresh frozen install.
- Live integration: `bun run test:integration` hits Anthropic if `TEST_ANTHROPIC_API_KEY` is set; skip for routine work, never count skips as `L2`/`L3`.
- Security gate: `bun run gate:security` runs `osv-scanner` + `gitleaks` and fails closed if either binary is missing.

## Invariants

- Server-only secrets: instantiate AI models only in `./server` or Next.js `./server-next` (`server-only`); never expose secrets in `./react` client components.
- Adapter-based & ESM-only: no database (`AiStorageAdapter` is consumer-provided); exports `.`, `./server`, `./server-next`, and `./react` (`"use client"`).
- Version source: `package.json` `"version"` is authoritative (bare SemVer, displayed with `v` prefix).
- Release gate: `npm publish` (`prepublishOnly` builds) requires explicit auth, npm maintainer login, green `quality / Z1: Gate`, and passing example E2E.

## Quality Exceptions

Follows `system1-quality` ([quality-slots.yml](.github/workflows/quality-slots.yml)); no automated CD workflow (local `npm publish` only).

- `L2 Runtime`: `N/A` (not a Worker); `L3 Integration`: `N/A` (remote keyed Anthropic only); `P1 Package`: `planned` (`publint`/`attw` not wired).
- `L1 Unit`: >=90% st/fn/ln, >=85% br; excludes `src/react/**`, `src/react.ts`, `src/server-next.ts`, `src/core/types.ts`, `src/index.ts`, `src/server.ts`.
- Pre-push gap (`planned`): `.husky/pre-push` runs working-tree `scripts/gate-security.ts` instead of stdin pushed-ref OIDs.
