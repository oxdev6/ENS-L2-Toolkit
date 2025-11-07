# ENS + L2 Toolkit: Technical Architecture

## System Overview

```
+---------------------------+     +-----------------------+
| Client Apps (dapps/wallet)| <-- | ENS + L2 Toolkit SDK  |
+---------------------------+     +-----------------------+
            ^                                ^
            |                                |
            v                                v
     +---------------+              +-----------------------+
     | Frontend Demo | <---HTTP---> | Toolkit Backend (API) |
     +---------------+              +-----------------------+
                                           |
            +-----------+------------------+-----------------+
            |           |                  |                 |
            v           v                  v                 v
    RPC Providers  Indexer/Cache       CCIP-Read Client   Chain Adapters
    (Alchemy/      (Redis / The Graph) (gateway clients)   (Optimism, Base)
    Public RPCs)                                          
            |
            v
     Onchain (L1 + L2s) — ENS Contracts / Resolvers / CCIP
```

## Components

### 1. SDK (Client Library)
- **TypeScript-first** with strict type checking
- High-level APIs for reading and writing ENS records
- React hooks for dapp integration
- Chain-agnostic abstraction layer

### 2. Toolkit Backend (Optional)
- Lightweight service for caching, batching, monitoring
- Provides stable API for frontend/CLI
- Can be optional for pure-client modes
- No private key storage or transaction signing

### 3. Chain Adapters
- Per-chain modules with chain-specific knowledge
- Registry addresses, resolver ABI quirks, gas estimation
- Implements `IChainAdapter` interface
- Initial: Optimism, Base

### 4. CCIP-Read Client
- Handles EIP-3668 flow
- Gateway orchestration with fallbacks
- Response validation
- Caching for read responses

### 5. Indexer / Cache
- The Graph subgraph for historical data
- Redis for low-latency caching
- Custom indexer for real-time events
- Postgres for historical records (Stage 2)

### 6. Frontend Demo / Dashboard
- Name lookup page
- Resolver explorer view
- Batch scanning (CSV upload)
- Integration examples

### 7. CLI
- Batch resolution commands
- Watch mode for name changes
- Write operations (set-text, set-addr)
- Chain configuration helpers

### 8. Monitoring & Observability
- Prometheus metrics
- Error tracking (Sentry)
- Health checks
- Grafana dashboards

---

## Data Models

### TypeScript Interfaces

```typescript
// Unique identifier across chains
type ChainId = number;

interface NameRecord {
  name: string;                 // "alice.eth"
  owner: string | null;         // address on the canonical chain
  resolver: string | null;
  textRecords: Record<string, string>; // key -> value
  addrRecords: Record<number, string>; // chainId -> address
  contentHash?: string | null;
  ttl?: number | null;
  lastUpdatedAt?: number | null; // unix timestamp
}

interface ResolverInfo {
  resolverAddress: string;
  supports: {
    addr: boolean;
    text: boolean;
    contentHash: boolean;
    ccipRead: boolean;
  };
  implementation: string; // resolver contract type
}

interface ChainConfig {
  chainId: ChainId;
  name: string;
  rpcUrls: string[]; // prioritized
  ensRegistryAddress?: string;
  ccipGateway?: string;
  notes?: string;
}

interface IChainAdapter {
  chainId: ChainId;
  getResolver(name: string): Promise<string | null>;
  callResolverMethod(
    resolverAddress: string,
    method: string,
    args: any[]
  ): Promise<any>;
  buildTx(
    signerAddress: string,
    method: string,
    params: any[]
  ): Promise<TxRequest>;
  estimateGas(txRequest: TxRequest): Promise<number>;
  sendTx(signer: Signer, txRequest: TxRequest): Promise<TxReceipt>;
  supportsCCIPRead(): boolean;
  getCCIPGateway(): string | null;
}
```

---

## Core SDK API

### Programmatic API (TypeScript)

```typescript
interface EnsToolkit {
  // Read Operations
  resolveName(
    name: string,
    opts?: { chainId?: ChainId; preferCCIP?: boolean }
  ): Promise<NameRecord>;
  
  lookupAddress(
    address: string,
    opts?: { chainId?: ChainId }
  ): Promise<string | null>;

  // Low-level
  getResolver(
    name: string,
    chainId: ChainId
  ): Promise<ResolverInfo | null>;

  // Write Operations (requires signer)
  setTextRecord(
    name: string,
    key: string,
    value: string,
    signer: Signer,
    opts?: TxOptions
  ): Promise<TxReceipt>;
  
  setAddr(
    name: string,
    chainId: ChainId,
    address: string,
    signer: Signer,
    opts?: TxOptions
  ): Promise<TxReceipt>;
  
  registerName(
    name: string,
    durationSec: number,
    signer: Signer,
    opts?: TxOptions
  ): Promise<TxReceipt>;

  // Helpers
  simulateTx(tx: TxRequest): Promise<SimulationResult>;
  estimateGas(tx: TxRequest): Promise<GasEstimate>;
}
```

### React Hooks

```typescript
// Resolve name to address
const { data, loading, error, refetch } = useEnsResolveName(
  "alice.eth",
  { chainId: 8453 } // Base
);

// Lookup address to name
const { data: name } = useEnsLookupAddress(
  "0x...",
  { chainId: 8453 }
);

// Get resolver info
const { data: resolver } = useEnsResolver(
  "alice.eth",
  { chainId: 8453 }
);

// Write operations
const [setText, { status, error }] = useSetTextRecord("alice.eth");
```

---

## Sequence Flows

### Read Flow (Resolve Name)

```
1. Client calls resolveName("alice.eth", { chainId: BASE })
   │
2. SDK checks local cache (Redis or memory)
   ├─ Cache hit → return NameRecord
   └─ Cache miss → continue
      │
3. SDK determines resolution strategy:
   ├─ If name's primary chain matches → use Chain Adapter
   └─ If cross-chain or CCIP-Read supported → use CCIP-Read Client
      │
4. Chain Adapter queries:
   ├─ Registry.getResolver(name)
   ├─ Resolver.addr(chainId)
   └─ Resolver.text(key) for all keys
      │
5. SDK normalizes response → NameRecord
   │
6. Cache result with TTL
   │
7. Return NameRecord to client
```

### Write Flow (Set Text Record)

```
1. Client calls setTextRecord("alice.eth", "key", "value", signer)
   │
2. SDK calls simulateTx() for safety
   ├─ Validates transaction will succeed
   └─ Returns simulation result
      │
3. SDK builds transaction via Chain Adapter:
   ├─ Resolver.setText(namehash, key, value)
   ├─ Estimates gas
   └─ Returns TxRequest
      │
4. User signs transaction via signer (wallet)
   │
5. SDK broadcasts transaction to network
   │
6. SDK watches for confirmations (multi-confirmation support)
   │
7. On confirmation:
   ├─ Update cache
   ├─ Emit event/webhook for subscribers
   └─ Return TxReceipt
```

### CCIP-Read Flow

```
1. SDK calls resolver.addr(chainId) via RPC
   │
2. Resolver reverts with OffchainLookup error (EIP-3668)
   │
3. SDK extracts gateway URL and call data from error
   │
4. SDK calls CCIP gateway with:
   ├─ Gateway URL (from error)
   ├─ Call data
   └─ Sender address
      │
5. Gateway returns:
   ├─ Response data
   ├─ Proof/signature (if applicable)
   └─ Expiration
      │
6. SDK validates response
   │
7. SDK replays original call with response data
   │
8. Return resolved address
```

---

## Chain Adapter Design

### Interface

```typescript
interface IChainAdapter {
  chainId: ChainId;
  
  // Resolver queries
  getResolver(name: string): Promise<string | null>;
  callResolverMethod(
    resolverAddress: string,
    method: string,
    args: any[]
  ): Promise<any>;
  
  // Transaction building
  buildTx(
    signerAddress: string,
    method: string,
    params: any[]
  ): Promise<TxRequest>;
  estimateGas(txRequest: TxRequest): Promise<number>;
  sendTx(signer: Signer, txRequest: TxRequest): Promise<TxReceipt>;
  
  // CCIP-Read support
  supportsCCIPRead(): boolean;
  getCCIPGateway(): string | null;
}
```

### Implementation Strategy

- **Optimism Adapter**: Handles OP Stack specifics, retry rules, base fee behavior
- **Base Adapter**: Handles Base-specific resolver contracts and RPC quirks
- **Error Handling**: Retries with exponential backoff, RPC provider failover
- **Gas Estimation**: Chain-specific gas estimation strategies

---

## Indexing Strategy

### MVP (Stage 1)
- **In-memory cache** or **Redis** for frequently accessed names
- **The Graph subgraph** for historical queries (if available)
- Simple event watching for real-time updates

### Stage 2+
- **Custom indexer service** watching:
  - `NameMigrated` events
  - `NewResolver` events
  - `TextChanged` events
  - `AddressChanged` events
- **Postgres** for historical record storage
- **Redis** for low-latency caching
- **The Graph** for complex queries

---

## Backend API (Optional)

### Responsibilities
- Cache & rate-limit RPC calls
- Provide batched endpoints (resolve many names)
- Webhooks/subscriptions for name changes
- Public health metrics / diagnostics
- **Note**: Backend is optional; SDK supports pure-client mode

### Endpoints (see `API_SPEC.md` for full spec)
- `GET /api/v1/resolve/:name` - Resolve name
- `POST /api/v1/resolve/batch` - Batch resolution
- `GET /api/v1/resolver/:name` - Get resolver info
- `GET /api/v1/health` - Health check
- `GET /api/v1/metrics` - Prometheus metrics

---

## Security & Safety

### Write Operations
- **Dry-run simulation** required before all writes
- **Clear warnings** for irreversible operations
- **Input validation** (disallow dangerous text record payloads)
- **No private key storage** in backend

### CCIP-Read
- **Response validation** (signatures, proofs if provided)
- **Gateway verification** (expected structure)
- **Rate limiting** to prevent abuse
- **Timeout handling** for gateway failures

### General
- **No centralized custody** - backend only caches/indexes
- **Open source** - security through transparency
- **Audit preparation** - code structured for security reviews

---

## Observability & Monitoring

### Metrics (Prometheus)
- Request rate per chain
- Cache hit ratio
- CCIP gateway latency and failures
- Transaction failure / revert rates
- Resolution latency (p50, p95, p99)

### Error Tracking
- Sentry integration for error tracking
- Structured logging (JSON format)
- Error categorization and alerting

### Health Checks
- Backend service health
- RPC provider availability
- Cache connectivity
- Gateway endpoint status

### Dashboards
- Grafana dashboards for operations view
- Real-time metrics visualization
- Alert rules for critical failures

---

## Testing Strategy

### Unit Tests
- Adapter implementations
- SDK core functions
- CCIP-Read client logic
- Cache layer
- **Target**: 80%+ coverage

### Integration Tests
- Fork Optimism and Base testnets
- Test resolver queries on real contracts
- Test write operations on testnets
- Test CCIP-Read flow with mock gateways

### E2E Tests
- Demo app integration tests
- CLI command tests
- Full resolution flow tests
- Cross-chain resolution tests

### Fuzz Tests
- Resolver output parsing
- Text record validation
- Name normalization

---

## Deployment & Infrastructure

### SDK Package
- **npm**: `@ens-l2-toolkit/core`, `@ens-l2-toolkit/react`, `@ens-l2-toolkit/cli`
- **TypeScript**: Strict mode, full type safety
- **CI/CD**: GitHub Actions for tests and releases

### Backend (Optional)
- **Runtime**: Node.js + TypeScript
- **Framework**: Fastify or Express
- **Hosting**: Cloud Run / AWS ECS / Fly.io
- **Containerization**: Docker

### Frontend Demo
- **Framework**: Next.js
- **Hosting**: Vercel
- **Styling**: Tailwind CSS or similar

### Cache & Storage
- **Redis**: Low-latency caching
- **Postgres**: Historical records (Stage 2)
- **The Graph**: Subgraph queries

### CI/CD
- **GitHub Actions**: Automated testing
- **Automated releases**: Semantic versioning
- **Docker builds**: Container images

---

## Extensibility Points

### Adding a New Chain
1. Implement `IChainAdapter` interface
2. Add chain config to `ChainConfig`
3. Register adapter in SDK
4. Add tests and documentation

### Adding Resolver Plugins
- Support resolver-specific methods
- Content hash decoding plugins
- Custom resolver interfaces

### Adding Notifications
- Plugin mechanism for notification channels
- Webhook support
- Email/Telegram/Discord integrations

---

## Performance & Scalability

### Caching
- **Aggressive caching** for read-heavy operations
- **TTL-based expiration** for name records
- **Cache invalidation** on writes

### Batching
- **Batch RPC calls** using multicall contracts
- **Batch resolution endpoints** in backend
- **Pagination** for large result sets

### CCIP-Read
- **Gateway selection** based on SLAs
- **Retries with exponential backoff**
- **Response caching** to avoid repeated requests

### Scalability Considerations
- **Horizontal scaling** for backend services
- **CDN** for static assets
- **Database indexing** for historical queries
- **Rate limiting** to prevent abuse

---

## Privacy & Data Retention

### Data Handling
- **No PII storage** unless user consents
- **Aggregate metrics only** for analytics
- **Opt-out support** for names requesting privacy

### Retention Policies
- **Cache TTL**: Configurable (default 1 hour)
- **Historical data**: User-configurable retention
- **Logs**: 30-day retention (configurable)

---

## Repository Structure

```
ens-l2-toolkit/
├── packages/
│   ├── sdk/              # Core TypeScript SDK
│   │   ├── src/
│   │   │   ├── core/
│   │   │   ├── adapters/
│   │   │   ├── ccip/
│   │   │   └── types.ts
│   │   ├── tests/
│   │   └── package.json
│   ├── react/            # React hooks
│   │   ├── src/
│   │   │   └── hooks/
│   │   ├── tests/
│   │   └── package.json
│   ├── cli/              # CLI package
│   │   ├── src/
│   │   │   └── commands/
│   │   └── package.json
│   └── adapters/         # Chain adapters
│       ├── optimism/
│       ├── base/
│       └── shared/
├── apps/
│   ├── demo-frontend/    # Next.js demo app
│   │   ├── pages/
│   │   ├── components/
│   │   └── package.json
│   └── backend-api/      # Optional backend service
│       ├── src/
│       │   ├── routes/
│       │   ├── cache/
│       │   └── indexer/
│       └── package.json
├── infra/
│   ├── indexer/          # Custom indexer service
│   ├── docker/
│   └── terraform/        # Infrastructure as code
├── docs/
│   ├── api/
│   ├── guides/
│   └── tutorials/
├── .github/
│   ├── workflows/
│   └── ISSUE_TEMPLATE/
├── package.json          # Root workspace config
├── tsconfig.json
└── README.md
```

---

## Design Principles

1. **Abstraction**: Single `ResolverService` hides chain differences
2. **Pluggable**: New adapters without changing core SDK
3. **Safe-by-default**: Dry-run simulation for all writes
4. **Minimal trust**: Backend only caches/indexes, no secrets
5. **Open & modular**: MIT license, clear extension points
6. **Type-safe**: Full TypeScript support with strict mode
7. **Performance-first**: Aggressive caching, batching, optimization

---

**Document Version**: 1.0  
**Last Updated**: [Date]  
**Status**: Architecture Design Complete

