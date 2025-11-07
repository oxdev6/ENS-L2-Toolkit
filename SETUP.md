# Setup Guide

## Prerequisites

- Node.js 18+ 
- pnpm 8+ (or npm/yarn)

## Installation

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build
```

## Development

```bash
# Run tests
pnpm test

# Run linter
pnpm lint

# Type check
pnpm type-check

# Run demo frontend
pnpm dev
```

## Project Structure

```
ens-l2-toolkit/
├── packages/
│   ├── sdk/          # Core SDK (@ens-l2-toolkit/core)
│   ├── react/        # React hooks (@ens-l2-toolkit/react)
│   └── cli/          # CLI tools (@ens-l2-toolkit/cli)
├── apps/
│   └── demo-frontend/ # Next.js demo app
└── docs/             # Documentation
```

## Usage Examples

### SDK

```typescript
import { EnsToolkit } from '@ens-l2-toolkit/core';

const toolkit = new EnsToolkit({
  chains: [
    {
      chainId: 8453,
      name: 'Base',
      rpcUrls: ['https://mainnet.base.org'],
    },
  ],
});

const record = await toolkit.resolveName('alice.eth', { chainId: 8453 });
```

### React Hooks

```typescript
import { useEnsResolveName } from '@ens-l2-toolkit/react';

const { data, loading, error } = useEnsResolveName(toolkit, 'alice.eth', {
  chainId: 8453,
});
```

### CLI

```bash
# Resolve name
ens-toolkit resolve alice.eth --chain 8453

# Set text record
ens-toolkit set-text alice.eth description "My name" --private-key <key>
```

## Next Steps

1. Configure RPC endpoints for your chains
2. Test with testnet names
3. Deploy demo frontend
4. Publish packages to npm

