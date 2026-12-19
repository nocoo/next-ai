# @nocoo/next-ai

Multi-provider AI SDK wrapper (Anthropic / OpenAI-compatible) with React settings UI for Next.js, Vite, and vinext.
Docs: [README](README.md) · [Docs Index](docs/README.md) · [Integration](docs/integration.md) · [Examples & E2E](docs/examples/01-examples-e2e.md) · [Retrospective](Retrospective.md)

## Commands & Pitfalls

- Native Bun 1.5 toolchain: `bun run check` (`bun fmt --check --no-script` + `bun lint --no-script --max-warnings=0` + `bun check --no-script`), `bun run test:coverage` (`bun test --preload ./__tests__/preload.ts __tests__/unit --coverage`), `bun run build` (`bun build --library ... --outdir dist --sourcemap=linked`).
- Example E2E (`L4`): run `bun run build` at root, then in `examples/next-app` (`:3100`) or `examples/vite-app` (`:5173`, mock `:5174`) run `bun run test:e2e`.
- Clean example reinstalls: incremental Bun `file:../../` installs in `examples/*` can hit `ENOENT`; move `node_modules` aside for a fresh frozen install.
- Live integration: `bun run test:integration` hits Anthropic if `TEST_ANTHROPIC_API_KEY` is set (runs without `__tests__/preload.ts`); skip for routine work, never count skips as `L2`/`L3`.
- Security gate: `bun run gate:security` runs `osv-scanner` + `gitleaks` and fails closed if either binary is missing.
- Ambient `server-only` typing: `types/server-only.d.ts` satisfies TS 7.0 `TS2882` for optional peer `server-only` in `src/server-next.ts`.
- Lint/format gaps vs Biome: `bun lint` lacks CSS/HTML rules, `performance/noDelete`, and `security/noSecrets` (covered by `gitleaks` in `.githooks/pre-commit` and `G1`).

## Invariants

- Server-only secrets: instantiate AI models only in `./server` or Next.js `./server-next` (`server-only`); never expose secrets in `./react` client components.
- Adapter-based & ESM-only: no database (`AiStorageAdapter` is consumer-provided); exports `.`, `./server`, `./server-next`, and `./react` (`"use client"`).
- Version source: `package.json` `"version"` is authoritative (bare SemVer, displayed with `v` prefix).
- Release gate: `npm publish` (`prepublishOnly` builds) requires explicit auth, npm maintainer login, green `quality / Z1: Gate`, and passing example E2E.

## Quality Exceptions

Follows `system1-quality` ([quality-slots.yml](.github/workflows/quality-slots.yml)); no automated CD workflow (local `npm publish` only).

- `L2 Runtime`: `N/A` (not a Worker); `L3 Integration`: `N/A` (remote keyed Anthropic only); `P1 Package`: `planned` (`publint`/`attw` not wired).
- `L1 Unit`: aggregate LCOV >=90% lines/functions via `base-ci` `bun-test` (Bun LCOV omits `BRF/BRH` branch records and ignores `/* v8 ignore */`); `source-globs` / `exclude-globs` exclude `src/react/**`, `src/react.ts`, `src/server-next.ts`, `src/core/types.ts`, `src/index.ts`, `src/server.ts`.
- Pre-push gap (`planned`): `.githooks/pre-push` runs working-tree `scripts/gate-security.ts` instead of stdin pushed-ref OIDs.
