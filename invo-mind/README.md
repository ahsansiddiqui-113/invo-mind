# Turborepo starter

This Turborepo starter is maintained by the Turborepo core team.

## Using this example

Run the following command:

```sh
npx create-turbo@latest
```

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `docs`: a [Next.js](https://nextjs.org/) app
- `web`: another [Next.js](https://nextjs.org/) app
- `@repo/ui`: a stub React component library shared by both `web` and `docs` applications
- `@repo/eslint-config`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting

### Build

To build all apps and packages, run the following command:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo build
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo build
yarn dlx turbo build
pnpm exec turbo build
```

You can build a specific package by using a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters):

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo build --filter=docs
```

Without global `turbo`:

```sh
npx turbo build --filter=docs
yarn exec turbo build --filter=docs
pnpm exec turbo build --filter=docs
```

### Develop

To develop all apps and packages, run the following command:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo dev
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo dev
yarn exec turbo dev
pnpm exec turbo dev
```

You can develop a specific package by using a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters):

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo dev --filter=web
```

Without global `turbo`:

```sh
npx turbo dev --filter=web
yarn exec turbo dev --filter=web
pnpm exec turbo dev --filter=web
```

### Remote Caching

> [!TIP]
> Vercel Remote Cache is free for all plans. Get started today at [vercel.com](https://vercel.com/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo can use a technique known as [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup?utm_source=turborepo-examples), then enter the following commands:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo login
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo login
yarn exec turbo login
pnpm exec turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo link
```

Without global `turbo`:

```sh
npx turbo link
yarn exec turbo link
pnpm exec turbo link
```

## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters)
- [Configuration Options](https://turborepo.dev/docs/reference/configuration)
- [CLI Usage](https://turborepo.dev/docs/reference/command-line-reference)


Plan You are a senior full-stack engineer helping me build a production-grade SaaS product. ## 🚀 Project Overview I am building a full-stack SaaS application called InvoMind. Goal: Turn a user's email inbox into an AI-powered financial assistant that automatically detects: * subscriptions * trials * renewals * invoices * hidden charges * duplicate services IMPORTANT: * This system does NOT use bank APIs * It relies entirely on Gmail data + AI parsing --- ## 🧱 Tech Stack * Monorepo: Turbo * Package manager: npm * Frontend: Next.js (PWA) * Backend: NestJS * Database: MongoDB (Mongoose) * Auth: Google OAuth + JWT * APIs: * Gmail API * OpenAI API --- ## 📁 Current Project Structure apps/ web/ → Next.js frontend api/ → NestJS backend apps/api/src/modules/ auth/ users/ email/ subscriptions/ ai-parser/ dashboard/ notifications/ Each module follows modular NestJS architecture. --- ## ✅ What Has Been Implemented * Monorepo setup using Turbo * NestJS backend initialized * Modules created: * auth * users * email * subscriptions * ai-parser * dashboard * notifications * MongoDB installed and configured * Mongoose dependency added * Environment variables configured (.env) * Basic app.module.ts exists * Folder structure is clean and scalable --- ## 🎯 Architecture Goal The system should follow this pipeline: Gmail API → Store raw emails in MongoDB → Send emails to AI parser → Extract structured data (subscriptions, price, renewal, etc.) → Store in subscriptions collection → Build insights for dashboard --- ## ⚠️ Current Issues (IMPORTANT) 1. There may be TypeScript errors in modules 2. Mongoose schemas are not fully implemented 3. Modules may not properly import/export dependencies 4. Services and controllers may be missing or incomplete 5. AppModule may not properly register all modules 6. Environment variables may not be properly used --- ## 🧩 What I Want You To Do ### 1. Fix All Existing Errors * Resolve TypeScript errors * Fix module imports/exports * Ensure project compiles without errors --- ### 2. Implement Mongoose Schemas Create proper schemas for: #### User * email * googleId * accessToken #### Email * userId * subject * from * snippet * body * receivedAt * parsed #### Subscription * userId * serviceName * price * currency * billingCycle * renewalDate * trialEnd * category * sourceEmailId --- ### 3. Connect MongoDB Properly * Use MongooseModule.forRoot() * Use environment variables * Ensure connection is stable --- ### 4. Create Basic Services + Controllers For: * users * email * subscriptions Include: * create * find * basic CRUD --- ### 5. Ensure Clean Architecture * Each module must: * have module.ts * service.ts * controller.ts * Use dependency injection properly * Keep code modular and scalable --- ## 🚀 Next Phases (DO NOT IMPLEMENT YET) Phase 1: * Google OAuth login * Save user + Gmail access token Phase 2: * Fetch emails via Gmail API * Store raw emails Phase 3: * AI parser using OpenAI * Extract structured subscription data Phase 4: * Dashboard insights --- ## ❌ Constraints * Do NOT build UI right now * Do NOT skip modular architecture * Do NOT hardcode secrets * Do NOT use PostgreSQL --- ## ✅ Output Format * Provide clean, working code * Show file-by-file structure * Fix errors first, then extend implementation * Keep everything production-ready --- Act like a senior engineer — not a beginner tutorial.