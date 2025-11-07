# ENS + L2 Toolkit: Repository Structure

## Directory Layout

```
ens-l2-toolkit/
├── packages/
│   ├── sdk/                      # Core TypeScript SDK
│   │   ├── src/
│   │   │   ├── core/
│   │   │   │   ├── EnsToolkit.ts
│   │   │   │   ├── ResolverService.ts
│   │   │   │   └── Cache.ts
│   │   │   ├── adapters/
│   │   │   │   ├── IChainAdapter.ts
│   │   │   │   ├── BaseAdapter.ts
│   │   │   │   └── OptimismAdapter.ts
│   │   │   ├── ccip/
│   │   │   │   ├── CCIPClient.ts
│   │   │   │   └── GatewayClient.ts
│   │   │   ├── types.ts
│   │   │   └── utils/
│   │   │       ├── namehash.ts
│   │   │       └── validation.ts
│   │   ├── tests/
│   │   │   ├── unit/
│   │   │   ├── integration/
│   │   │   └── fixtures/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── README.md
│   │
│   ├── react/                    # React hooks
│   │   ├── src/
│   │   │   ├── hooks/
│   │   │   │   ├── useEnsResolveName.ts
│   │   │   │   ├── useEnsLookupAddress.ts
│   │   │   │   ├── useEnsResolver.ts
│   │   │   │   └── useSetTextRecord.ts
│   │   │   └── index.ts
│   │   ├── tests/
│   │   ├── package.json
│   │   └── README.md
│   │
│   ├── cli/                      # CLI package
│   │   ├── src/
│   │   │   ├── commands/
│   │   │   │   ├── resolve.ts
│   │   │   │   ├── set-text.ts
│   │   │   │   ├── watch.ts
│   │   │   │   └── batch.ts
│   │   │   ├── config.ts
│   │   │   └── index.ts
│   │   ├── bin/
│   │   │   └── ens-toolkit
│   │   ├── package.json
│   │   └── README.md
│   │
│   └── adapters/                 # Shared adapter utilities
│       ├── src/
│       │   ├── base/
│       │   ├── optimism/
│       │   └── shared/
│       └── package.json
│
├── apps/
│   ├── demo-frontend/            # Next.js demo app
│   │   ├── pages/
│   │   │   ├── index.tsx
│   │   │   ├── resolve.tsx
│   │   │   └── resolver.tsx
│   │   ├── components/
│   │   │   ├── NameLookup.tsx
│   │   │   ├── ResolverExplorer.tsx
│   │   │   └── BatchScanner.tsx
│   │   ├── public/
│   │   ├── package.json
│   │   ├── next.config.js
│   │   └── README.md
│   │
│   └── backend-api/              # Optional backend service
│       ├── src/
│       │   ├── routes/
│       │   │   ├── resolve.ts
│       │   │   ├── lookup.ts
│       │   │   ├── resolver.ts
│       │   │   ├── health.ts
│       │   │   └── metrics.ts
│       │   ├── cache/
│       │   │   └── RedisCache.ts
│       │   ├── indexer/
│       │   │   └── EventWatcher.ts
│       │   ├── server.ts
│       │   └── config.ts
│       ├── tests/
│       ├── Dockerfile
│       ├── package.json
│       └── README.md
│
├── infra/
│   ├── indexer/                  # Custom indexer service
│   │   ├── src/
│   │   │   ├── indexer.ts
│   │   │   └── eventHandlers.ts
│   │   └── package.json
│   ├── docker/
│   │   ├── Dockerfile.sdk
│   │   ├── Dockerfile.backend
│   │   └── docker-compose.yml
│   └── terraform/                # Infrastructure as code
│       ├── main.tf
│       ├── variables.tf
│       └── outputs.tf
│
├── docs/
│   ├── api/
│   │   ├── sdk.md
│   │   ├── react-hooks.md
│   │   └── cli.md
│   ├── guides/
│   │   ├── getting-started.md
│   │   ├── chain-adapters.md
│   │   └── ccip-read.md
│   ├── tutorials/
│   │   ├── basic-resolution.md
│   │   ├── react-integration.md
│   │   └── cli-usage.md
│   └── architecture/
│       ├── overview.md
│       └── sequence-diagrams.md
│
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── release.yml
│   │   └── test.yml
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
│
├── package.json                  # Root workspace config
├── tsconfig.json                 # Root TypeScript config
├── pnpm-workspace.yaml           # pnpm workspace (or npm/yarn)
├── .gitignore
├── .eslintrc.js
├── .prettierrc
├── LICENSE                       # MIT
└── README.md
```

---

## Package Details

### `packages/sdk`
Core TypeScript SDK with chain-agnostic resolution logic.

**Key Files:**
- `EnsToolkit.ts`: Main SDK class
- `ResolverService.ts`: Resolution orchestration
- `Cache.ts`: Caching layer abstraction

**Dependencies:**
- `ethers` (v6)
- `@ethersproject/namehash`
- `redis` (optional, for Redis caching)

### `packages/react`
React hooks for dapp integration.

**Key Files:**
- `useEnsResolveName.ts`: Resolve name hook
- `useEnsLookupAddress.ts`: Reverse lookup hook
- `useSetTextRecord.ts`: Write operation hook

**Dependencies:**
- `react` (^18.0.0)
- `@ens-l2-toolkit/core` (workspace)

### `packages/cli`
Command-line interface for batch operations.

**Key Files:**
- `commands/resolve.ts`: Name resolution command
- `commands/set-text.ts`: Set text record command
- `commands/watch.ts`: Watch mode for name changes

**Dependencies:**
- `commander` (CLI framework)
- `@ens-l2-toolkit/core` (workspace)

### `apps/demo-frontend`
Next.js demo application showcasing SDK usage.

**Key Pages:**
- `/`: Homepage with name lookup
- `/resolve`: Name resolution demo
- `/resolver`: Resolver explorer

**Dependencies:**
- `next` (^14.0.0)
- `react` (^18.0.0)
- `@ens-l2-toolkit/react` (workspace)
- `tailwindcss` (styling)

### `apps/backend-api`
Optional backend service for caching and batching.

**Key Files:**
- `routes/resolve.ts`: Resolution endpoints
- `cache/RedisCache.ts`: Redis caching implementation
- `indexer/EventWatcher.ts`: Event indexing service

**Dependencies:**
- `fastify` (or `express`)
- `redis`
- `@ens-l2-toolkit/core` (workspace)

---

## Workspace Configuration

### Root `package.json`
```json
{
  "name": "ens-l2-toolkit",
  "version": "0.1.0",
  "private": true,
  "workspaces": [
    "packages/*",
    "apps/*"
  ],
  "scripts": {
    "build": "pnpm -r build",
    "test": "pnpm -r test",
    "lint": "pnpm -r lint",
    "type-check": "pnpm -r type-check"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0"
  }
}
```

### TypeScript Configuration

**Root `tsconfig.json`:**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "exclude": ["node_modules", "dist"]
}
```

---

## Development Workflow

### Setup
```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test

# Run linting
pnpm lint
```

### Adding a New Chain Adapter

1. Create adapter in `packages/adapters/src/<chain-name>/`
2. Implement `IChainAdapter` interface
3. Add chain config to SDK
4. Write tests
5. Update documentation

### Publishing

```bash
# Build all packages
pnpm build

# Publish SDK
cd packages/sdk && pnpm publish

# Publish React hooks
cd packages/react && pnpm publish

# Publish CLI
cd packages/cli && pnpm publish
```

---

## CI/CD Pipeline

### GitHub Actions Workflow

**`.github/workflows/ci.yml`:**
- Run tests on all packages
- Type checking
- Linting
- Build verification

**`.github/workflows/release.yml`:**
- Automated releases on version tags
- Publish to npm
- Create GitHub releases

---

## Documentation Structure

- **API Docs**: Auto-generated from TypeDoc
- **Guides**: Step-by-step tutorials
- **Tutorials**: Example integrations
- **Architecture**: System design docs

---

**Document Version**: 1.0  
**Last Updated**: [Date]

