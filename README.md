# School ERP: Web

Next.js web app for school admins, office staff and teachers. Deploys to Vercel.

| Repo                                                                       | What it holds                                                                  |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [school-erp](https://github.com/gokulakrishna441/school-erp)               | NestJS API, database, and the shared package `@gokulakrishna441/school-shared` |
| **school-erp-web** (this repo)                                             | Next.js web app                                                                |
| [school-erp-mobile](https://github.com/gokulakrishna441/school-erp-mobile) | Expo / React Native app                                                        |

## Getting started

Requirements: Node 22+, pnpm 10, and a GitHub token with `read:packages` (for the shared package).

```bash
export NODE_AUTH_TOKEN=<github token with read:packages>
pnpm install
pnpm dev            # http://localhost:3000
```

## Commands

```bash
pnpm lint && pnpm typecheck && pnpm build
```

## Connecting to the API

The browser only talks to this site. `next.config.ts` proxies `/api/*` to the API given by `API_ORIGIN` (e.g. `https://school-erp-api.onrender.com`), so sign-in cookies stay first-party and httpOnly. Locally: `API_ORIGIN=http://localhost:4000 pnpm dev`.

## Shared code

Form rules (Zod schemas) and design tokens come from `@gokulakrishna441/school-shared`, published by the API repo. Never copy those rules into this repo: change them there, release a new version, then bump it here.

## Deploying

Vercel project `school-erp-web` (team code-with-gk) builds every push. Vercel needs `NODE_AUTH_TOKEN` (a token with `read:packages`) to install the shared package, and `API_ORIGIN` (the API's URL) for sign-in. Changing `API_ORIGIN` needs a redeploy.

See [SECURITY.md](SECURITY.md).
