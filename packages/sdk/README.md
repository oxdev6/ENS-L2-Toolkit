# @ens-l2-toolkit/core

Core SDK for ENS name resolution and management across Layer 2 rollups.

## Installation

```bash
npm install @ens-l2-toolkit/core
```

## Usage

```typescript
import { EnsToolkit } from '@ens-l2-toolkit/core';

const toolkit = new EnsToolkit({
  chains: [
    {
      chainId: 8453,
      name: 'Base',
      rpcUrls: ['https://mainnet.base.org'],
    },
    {
      chainId: 10,
      name: 'Optimism',
      rpcUrls: ['https://mainnet.optimism.io'],
    },
  ],
});

// Resolve a name
const record = await toolkit.resolveName('alice.eth', { chainId: 8453 });
console.log(record.addrRecords[8453]);

// Lookup address
const name = await toolkit.lookupAddress('0x...', { chainId: 8453 });
```

## API

See the [full documentation](../../docs/api/sdk.md) for complete API reference.

