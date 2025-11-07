<div align="center">

# 🌐 ENS + L2 Toolkit

**A unified TypeScript SDK for ENS name resolution and management across Layer 2 rollups**

[![npm version](https://img.shields.io/npm/v/@ens-l2-toolkit/core?style=for-the-badge)](https://www.npmjs.com/package/@ens-l2-toolkit/core)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![CI](https://img.shields.io/github/workflow/status/ens-l2-toolkit/ens-l2-toolkit/CI?style=for-the-badge)](https://github.com/ens-l2-toolkit/ens-l2-toolkit/actions)

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [Examples](#-examples) • [Contributing](#-contributing)

</div>

---

## ✨ Features

<div align="center">

| Feature | Description |
|---------|-------------|
| 🔗 **Unified API** | Single interface for resolving ENS names across all L2s |
| ⚛️ **React Hooks** | Seamless dapp integration with built-in caching |
| 🛠️ **CLI Tools** | Batch operations and automation |
| 🔌 **Chain Adapters** | Optimism, Base, and extensible architecture |
| 🌐 **CCIP-Read** | Cross-chain resolution support |
| 📦 **Type Safe** | Full TypeScript support with comprehensive types |
| 🚀 **Production Ready** | Comprehensive testing and error handling |
| ⚡ **Fast** | Intelligent caching and retry logic |

</div>

---

## 🚀 Quick Start

### Installation

```bash
# Core SDK
npm install @ens-l2-toolkit/core

# React Hooks (optional)
npm install @ens-l2-toolkit/react

# CLI Tools (optional)
npm install -g @ens-l2-toolkit/cli
```

### Basic Usage

```typescript
import { EnsToolkit } from '@ens-l2-toolkit/core';

// Initialize toolkit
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

// Resolve an ENS name
const record = await toolkit.resolveName('alice.eth', { chainId: 8453 });
console.log(record.addrRecords[8453]); // Address on Base
console.log(record.textRecords); // All text records

// Lookup address to name
const name = await toolkit.lookupAddress('0x...', { chainId: 8453 });
console.log(name); // 'alice.eth'
```

---

## 📚 Examples

### React Integration

```tsx
import { useEnsResolveName } from '@ens-l2-toolkit/react';
import { EnsToolkit } from '@ens-l2-toolkit/core';

function MyComponent() {
  const toolkit = new EnsToolkit({
    chains: [{ chainId: 8453, name: 'Base', rpcUrls: ['...'] }],
  });

  const { data, loading, error, retry } = useEnsResolveName(
    toolkit,
    'alice.eth',
    {
      chainId: 8453,
      retryCount: 3,
    }
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message} <button onClick={retry}>Retry</button></div>;

  return (
    <div>
      <h2>{data?.name}</h2>
      <p>Address: {data?.addrRecords[8453]}</p>
    </div>
  );
}
```

### CLI Usage

```bash
# Resolve a single name
ens-toolkit resolve alice.eth --chain 8453

# Set a text record
ens-toolkit set-text alice.eth description "My ENS name" \
  --private-key $PRIVATE_KEY \
  --chain 8453

# Batch resolve from file
ens-toolkit batch names.txt --chain 8453 --output results.json
```

### Error Handling

```typescript
import { EnsToolkit, EnsToolkitError, ChainNotSupportedError } from '@ens-l2-toolkit/core';

try {
  const record = await toolkit.resolveName('alice.eth', { chainId: 999 });
} catch (error) {
  if (error instanceof ChainNotSupportedError) {
    console.error('Chain not supported:', error.message);
  } else if (error instanceof EnsToolkitError) {
    console.error('Toolkit error:', error.message, error.code);
  } else {
    console.error('Unknown error:', error);
  }
}
```

### Advanced: Custom Cache

```typescript
import { EnsToolkit } from '@ens-l2-toolkit/core';
import { RedisCache } from './custom-cache'; // Your custom cache

const toolkit = new EnsToolkit({
  chains: [...],
  cache: new RedisCache(), // Use custom cache
  retryConfig: {
    maxRetries: 5,
    retryDelay: 2000,
  },
});
```

---

## 🏗️ Architecture

```
┌─────────────────┐
│   Your DApp     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  React Hooks    │  ← @ens-l2-toolkit/react
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Core SDK       │  ← @ens-l2-toolkit/core
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌────────┐ ┌──────────┐
│Adapter │ │  Cache   │
└───┬────┘ └──────────┘
    │
    ▼
┌─────────────┐
│  L2 Chains  │  (Optimism, Base, etc.)
└─────────────┘
```

---

## 📦 Packages

| Package | Description | npm |
|---------|-------------|-----|
| `@ens-l2-toolkit/core` | Core SDK with chain adapters | [![npm](https://img.shields.io/npm/v/@ens-l2-toolkit/core)](https://www.npmjs.com/package/@ens-l2-toolkit/core) |
| `@ens-l2-toolkit/react` | React hooks for dapp integration | [![npm](https://img.shields.io/npm/v/@ens-l2-toolkit/react)](https://www.npmjs.com/package/@ens-l2-toolkit/react) |
| `@ens-l2-toolkit/cli` | CLI tools for batch operations | [![npm](https://img.shields.io/npm/v/@ens-l2-toolkit/cli)](https://www.npmjs.com/package/@ens-l2-toolkit/cli) |

---

## 🔌 Supported Chains

| Chain | Chain ID | Status | Notes |
|-------|----------|--------|-------|
| **Base** | 8453 | ✅ Production | Mainnet ready |
| **Optimism** | 10 | ✅ Production | Mainnet ready |
| **Base Sepolia** | 84531 | ✅ Testnet | For testing |
| **Optimism Sepolia** | 11155420 | ✅ Testnet | For testing |
| **Arbitrum** | 42161 | 🚧 Coming Soon | In development |
| **Scroll** | 534352 | 🚧 Coming Soon | In development |

---

## 📖 Documentation

- 📘 [Getting Started Guide](./docs/guides/getting-started.md)
- 📗 [API Reference](./docs/api/sdk.md)
- 📙 [React Hooks](./docs/api/react-hooks.md)
- 📕 [CLI Usage](./docs/api/cli.md)
- 🏛️ [Architecture](./docs/architecture/overview.md)
- 🔄 [Sequence Diagrams](./docs/architecture/sequence-diagrams.md)

---

## 🛠️ Development

### Prerequisites

- Node.js 18+
- pnpm 8+ (or npm/yarn)

### Setup

```bash
# Clone repository
git clone https://github.com/ens-l2-toolkit/ens-l2-toolkit.git
cd ens-l2-toolkit

# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test

# Run demo frontend
pnpm dev
```

### Project Structure

```
ens-l2-toolkit/
├── packages/
│   ├── sdk/          # Core SDK (@ens-l2-toolkit/core)
│   ├── react/        # React hooks (@ens-l2-toolkit/react)
│   └── cli/          # CLI tools (@ens-l2-toolkit/cli)
├── apps/
│   └── demo-frontend/ # Next.js demo application
├── docs/             # Documentation
└── .github/          # CI/CD workflows
```

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

1. 🍴 Fork the repository
2. 🌿 Create your feature branch (`git checkout -b feature/amazing-feature`)
3. 💾 Commit your changes (`git commit -m 'Add some amazing feature'`)
4. 📤 Push to the branch (`git push origin feature/amazing-feature`)
5. 🔀 Open a Pull Request

### Adding a New Chain Adapter

See our [Chain Adapter Guide](./docs/guides/chain-adapters.md) for instructions on adding support for new L2 networks.

---

## 🗺️ Roadmap

- [x] Core SDK with Optimism + Base support
- [x] React hooks with retry logic
- [x] CLI tools with batch operations
- [x] Beautiful demo frontend
- [x] Comprehensive error handling
- [ ] CCIP-Read full implementation
- [ ] Arbitrum adapter
- [ ] Scroll adapter
- [ ] The Graph integration
- [ ] Security audit
- [ ] Performance optimizations

---

## 📄 License

MIT License - see [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- [ENS Labs](https://ens.domains/) for the ENS protocol
- [Ethers.js](https://ethers.org/) for Ethereum interaction
- The ENS and L2 communities for feedback and support

---

## 💬 Support

- 📖 [Documentation](./docs)
- 💬 [Discussions](https://github.com/ens-l2-toolkit/ens-l2-toolkit/discussions)
- 🐛 [Issue Tracker](https://github.com/ens-l2-toolkit/ens-l2-toolkit/issues)
- 📧 Email: [your-email]

---

<div align="center">

**Built with ❤️ for the ENS and L2 communities**

[⭐ Star us on GitHub](https://github.com/ens-l2-toolkit/ens-l2-toolkit) • [📦 npm](https://www.npmjs.com/org/ens-l2-toolkit) • [🐦 Twitter](https://twitter.com/ensl2toolkit)

</div>
