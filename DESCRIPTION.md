# ENS + L2 Toolkit: Project Description

## Short Description (150 words)

The ENS + L2 Toolkit is an open-source TypeScript SDK that provides a unified API for ENS name resolution and management across Layer 2 rollups. As ENS evolves toward ENSv2 with native L2 support, developers face fragmented implementations across Optimism, Base, Arbitrum, and other rollups. This toolkit bridges that gap by offering consistent APIs, React hooks, and CLI tools that abstract away chain-specific complexity, enabling faster ENSv2 adoption and better cross-rollup user experiences.

**Key Features:**
- Unified resolution API across Ethereum mainnet, Base, Optimism, and extensible to other L2s
- React hooks for seamless dapp integration with built-in caching and retry logic
- CLI tools for batch operations and automation
- TypeScript-first with full type safety
- Production-ready with comprehensive error handling

**Impact:** Reduces ENS integration time from days to hours, accelerates ENSv2 adoption, and provides MIT-licensed public good tooling for the ecosystem.

---

## Medium Description (300 words)

The ENS + L2 Toolkit is a comprehensive, open-source TypeScript SDK designed to unify ENS name resolution and management across multiple Layer 2 rollups. As the Ethereum Name Service transitions to ENSv2 with native L2 support, developers building wallets, dapps, and smart contracts face significant challenges due to fragmented implementations across different rollups.

**The Problem:**
Each L2 rollup (Optimism, Base, Arbitrum, Scroll, etc.) handles ENS resolution differently, with varying contract interfaces, RPC requirements, and resolution patterns. Developers must write custom code for each chain, understand chain-specific resolver contracts, and manually handle CCIP-Read gateway configurations. This fragmentation slows ENSv2 adoption and creates unnecessary friction.

**The Solution:**
Our toolkit provides a single, developer-friendly abstraction layer that:
- Resolves ENS names across Ethereum mainnet, Base, Optimism, and other supported chains
- Offers React hooks (`useEnsResolveName`, `useEnsLookupAddress`, `useEnsResolver`) with automatic caching and retry logic
- Includes CLI tools for batch operations, name watching, and record management
- Implements robust error handling with custom error classes and retry mechanisms
- Supports CCIP-Read for cross-chain resolution (in development)

**Technical Highlights:**
- Modular adapter architecture for easy chain extension
- Intelligent caching with configurable TTL
- Exponential backoff retry logic for reliability
- Full TypeScript support with comprehensive type definitions
- Beautiful, responsive demo frontend showcasing capabilities

**Impact:**
This toolkit directly supports ENS Labs' ENSv2 roadmap, reduces developer integration time from days to hours, and accelerates ecosystem adoption of ENSv2 features. It's MIT-licensed, community-driven, and designed as a public good for the ENS and L2 communities.

---

## Long Description (500 words)

### ENS + L2 Toolkit: A Multichain Resolver SDK for Developers

The ENS + L2 Toolkit is a production-ready, open-source TypeScript SDK that provides a unified, developer-friendly abstraction layer for ENS name resolution and management across Layer 2 rollups. As the Ethereum Name Service evolves toward ENSv2 with native L2 support, this toolkit addresses a critical infrastructure gap in the early ENSv2 ecosystem.

#### The Challenge

ENS is transitioning to ENSv2, where name registration and resolution move to Layer 2 rollups to reduce gas costs and expand usability. However, this transition has created significant fragmentation:

- **Fragmented Implementations**: Each L2 rollup (Optimism, Base, Arbitrum, Scroll, zkSync, etc.) handles ENS resolution differently, with varying contract interfaces, RPC requirements, and resolution patterns.

- **Developer Friction**: Developers building wallets, dapps, or smart contracts that need ENS integration must understand chain-specific resolver contracts, implement custom resolution logic for each L2, handle CCIP-Read gateway configurations manually, and write boilerplate code for cross-chain name lookups.

- **Missing Abstraction Layer**: While infrastructure components exist (CCIP-Read gateways, ENS.js for mainnet), there's no unified SDK that abstracts ENS operations across multiple L2s, forcing developers to reinvent the wheel.

- **Slow Adoption**: Without developer-friendly tooling, the ecosystem is slower to adopt ENSv2 features, limiting network effects and utility.

#### Our Solution

The ENS + L2 Toolkit fills this gap by providing:

**1. Unified Core SDK** (`@ens-l2-toolkit/core`)
- Chain-agnostic resolution functions with a single API
- Address-to-name and name-to-address lookups
- Multi-chain batch resolution
- Resolver contract abstraction layer
- Intelligent caching with configurable TTL
- Exponential backoff retry logic

**2. React Integration** (`@ens-l2-toolkit/react`)
- `useEnsResolveName` - Resolve name to NameRecord with caching
- `useEnsLookupAddress` - Reverse lookup with retry logic
- `useEnsResolver` - Get resolver information
- Built-in error handling and loading states
- Automatic request cancellation on unmount

**3. CLI Tools** (`@ens-l2-toolkit/cli`)
- Batch resolution from files
- Name watching and monitoring
- Text record management
- Chain configuration helpers

**4. Chain Adapters**
- Ethereum mainnet adapter (primary)
- Optimism adapter with retry logic
- Base adapter with retry logic
- Extensible architecture for additional L2s

**5. Demo Frontend**
- Beautiful, modern UI with Tailwind CSS
- Name lookup and resolver explorer
- Dark mode support
- Responsive design

#### Technical Excellence

- **Type Safety**: Full TypeScript support with comprehensive type definitions
- **Error Handling**: Custom error classes (`EnsToolkitError`, `ChainNotSupportedError`, `ResolverNotFoundError`) with error codes and context
- **Reliability**: Retry logic with exponential backoff, request cancellation, and graceful error recovery
- **Performance**: Intelligent caching, batch operations, and optimized RPC calls
- **Developer Experience**: Clear documentation, examples, and helpful error messages

#### Impact & Alignment

This toolkit directly supports ENS Labs' ENSv2 rollout and L2 expansion by:
- Reducing ENS integration time from days to hours
- Lowering the barrier to entry for developers
- Standardizing ENS integration patterns across rollups
- Accelerating ecosystem adoption of ENSv2 features

It's MIT-licensed, community-driven, and designed as a public good for the ENS and L2 communities. The toolkit is production-ready, with comprehensive testing, error handling, and documentation.

---

## One-Liner (for badges/tags)

**Unified TypeScript SDK for ENS name resolution across Ethereum mainnet and Layer 2 rollups**

---

## Keywords/Tags

- ENS (Ethereum Name Service)
- Layer 2 (L2)
- TypeScript SDK
- React Hooks
- Multichain
- ENSv2
- Optimism
- Base
- Ethereum
- Name Resolution
- Public Good
- Open Source

---

## Use Cases

1. **Wallet Developers**: Integrate ENS resolution across multiple chains
2. **Dapp Builders**: Add ENS support to applications with minimal code
3. **DAO Tools**: Batch manage ENS records across chains
4. **Infrastructure Providers**: Build ENS-related services on top of the SDK

---

**Status**: ✅ Production Ready  
**License**: MIT  
**Version**: 0.1.0

