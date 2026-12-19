# Changelog

All notable changes to this project will be documented in this file.

## [0.4.8] - 2026-12-19

### Changed

- Migrate tooling to native Bun 1.5.0 (`bun build`, `bun test`, `bun check`, `bun lint`, `bun fmt`), replace Husky with `.githooks`, and remove Biome, Vitest, tsup, TypeScript, and lint-staged devDependencies and configs.
- Add `bunfig.toml` and `types/server-only.d.ts`, update tests/examples for Bun 1.5 compatibility, and bump `nocoo/base-ci` pins to `v2026.28`.
- Bump `examples/vite-app` to `vite@8.4.4` (`^8.4.2`) and `@vitejs/plugin-react@6.3.1` (`^6.3.1`).

## [0.4.7] - 2026-12-18

### Changed

- Bump `nocoo/base-ci` pins to `v2026.27` (default Node.js `26.15.1`, CVE-2026-143945).

## [0.4.1] - 2026-10-13

### Changed

- Upgrade the Next.js example from 15.5.15 to exactly 16.3.8, retaining React 19.2.5 and using webpack for Bun's local SDK links.
- Align the example's TypeScript JSX runtime and generated development types with Next.js 16.
- Patch source-map-js to 1.2.2 in the library and both examples to address GHSA-68fv-2mgg-jv7q.
- Include unreleased changes since v0.2.1: AI SDK 7 / provider SDK 4, Anthropic-compatible bearer authentication, Next.js and Vite browser examples, Vitest coverage, shared CI, dependency security overrides and bilingual documentation.

## [0.2.1] - 2026-04-18

### Added

- **CI Workflow** — GitHub Actions CI with base-ci@v2026 for automated testing
- **Unit Tests** — Cover `aiCompleteWithRetry` retry paths for improved reliability

### Changed

- **lint-staged** — Add lint-staged for pre-commit quality checks (G1 compliance)
- **Lint Strictness** — Enforce `--max-warnings=0` for 6DQ G1 compliance

## [0.2.0] - 2026-04-06

### Added

- **Dual Server Entry Points** — `/server` for universal compatibility, `/server-next` for Next.js strict mode
- **Framework Agnostic** — Full support for Vite, vinext, and other non-Next.js frameworks

### Fixed

- Remove `server-only` import from `helpers.ts` (was missed in 0.1.1)

### Changed

- `server-only` is now an optional peer dependency (only needed for `/server-next`)
- `/server` no longer imports `server-only`, making it compatible with Vite SSR

## [0.1.0] - 2026-04-06

### Added

- **Core Types** — Full TypeScript definitions for AI configuration, providers, and storage adapters
- **Multi-Provider Support** — Built-in support for Anthropic, MiniMax, GLM (Zhipu), AIHubMix
- **Custom Provider Registration** — `AiProviderRegistry` for adding custom providers with URL-based endpoints
- **Prompt Template System** — `PromptTemplateRegistry` for multi-section prompts with Mustache-style variable substitution
- **Server Helpers** — High-level functions: `aiComplete`, `aiChat`, `aiStream`, `aiCompleteWithRetry`
- **React Components**
  - `AiConfigProvider` — Context provider for settings management
  - `AiSettingsPanel` — Complete settings UI with provider, model, and API key configuration
  - `ProviderSelect`, `ModelSelect`, `ApiKeyInput` — Individual form components
  - `PromptTemplateSelector` — Template selection component
- **React Hooks** — `useAiSettings`, `useAiTest`, `useProviderRegistry`
- **Configuration Validation** — `validateAiConfig`, `validateTestConfig` for input validation
- **Server/Client Separation** — `server-only` protection for sensitive server modules
- **Basalt Design System** — CSS variable-based styling with light/dark mode support

### Security

- API keys stored server-side only (never in client localStorage)
- `server-only` package prevents accidental client-side imports of server modules
- Test connection supports using stored API key without re-entering

### Developer Experience

- 98.81% line coverage, 96.88% function coverage
- Biome for linting and formatting
- Husky pre-commit hooks for quality gates
- ESM and CJS dual format build
- Full TypeScript strict mode support
