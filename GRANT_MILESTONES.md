# ENS + L2 Toolkit: Grant Milestones & Deliverables

## Grant Description (for ENS PG Builder Portal)

### Project Title
**ENS + L2 Toolkit: A Multichain Resolver SDK for Developers**

### Short Description
An open-source TypeScript SDK that provides a unified API for ENS name resolution and management across Layer 2 rollups (Optimism, Base, and extensible to others). Includes React hooks, CLI tools, and a demo dashboard to accelerate ENSv2 adoption and reduce developer friction.

### Problem Statement
ENSv2 is moving to L2s, but each rollup (Optimism, Base, Arbitrum, etc.) has different implementations. Developers building ENS features must write custom code for each chain—slowing adoption and creating friction. There's no unified SDK that abstracts ENS operations across multiple L2s.

### Solution
A lightweight, modular SDK with:
- Unified API for resolving ENS names across all L2s
- React hooks (`useEnsName`, `useEnsAddress`) for dapp integration
- CLI tools for batch operations
- Chain adapters (starting with Optimism + Base, extensible architecture)
- CCIP-Read integration for cross-chain resolution

### Impact
- **Developer Enablement**: Reduces ENS integration from days to hours
- **ENSv2 Adoption**: Lowers barrier to entry, accelerates ecosystem growth
- **Public Good**: MIT-licensed, community-driven, no vendor lock-in
- **Ecosystem Alignment**: Directly supports ENS Labs' ENSv2 roadmap

---

## Milestone Breakdown

### Milestone 1: MVP Core SDK (Stage 1)
**Grant Amount**: 0.5 - 1 ETH (or equivalent in USDC)

**Timeline**: 4-6 weeks

**Deliverables**:

1. **Core SDK Package** (`@ens-l2-toolkit/core`)
   - Published to npm with version 0.1.0
   - Core API: `resolveName()`, `lookupAddress()`, `getResolver()`
   - TypeScript interfaces: `NameRecord`, `ResolverInfo`, `ChainConfig`
   - Chain abstraction layer with `IChainAdapter` interface

2. **Chain Adapters**
   - Optimism adapter (fully implemented and tested)
   - Base adapter (fully implemented and tested)
   - Both adapters support resolver queries via RPC

3. **Demo Frontend**
   - Deployed to Vercel (or similar)
   - Name lookup page showing normalized `NameRecord`
   - Resolver explorer view
   - Integration examples (React snippets)

4. **Documentation**
   - Public GitHub repository with MIT license
   - README with installation and quick start
   - API documentation (TypeDoc)
   - 1 tutorial: example app integration guide
   - Contribution guidelines

5. **Testing & Quality**
   - Unit tests for adapters (80%+ coverage)
   - Integration tests on testnets (Optimism Sepolia, Base Sepolia)
   - CI/CD pipeline (GitHub Actions)

**Acceptance Criteria**:
- ✅ SDK resolves ENS names on Optimism and Base testnets
- ✅ Demo frontend successfully displays `NameRecord` for test names
- ✅ All tests pass in CI
- ✅ Package published to npm and installable
- ✅ Documentation is clear and complete

**Success Metrics**:
- Package has 10+ downloads/week within first month
- Demo receives 50+ unique visitors
- Repository has 20+ stars

---

### Milestone 2: Write Operations & CLI
**Grant Amount**: 0.5 ETH (or equivalent in USDC)

**Timeline**: 3-4 weeks (after Milestone 1)

**Deliverables**:

1. **Write Operations**
   - `setTextRecord()` with transaction building
   - `setAddr()` for setting address records
   - `simulateTx()` for dry-run safety
   - `estimateGas()` for gas estimation
   - Signer integration (ethers.js compatible)

2. **CLI Package** (`@ens-l2-toolkit/cli`)
   - `ens-toolkit resolve <name> --chain <chainId>`
   - `ens-toolkit set-text <name> <key> <value> --signer <wallet>`
   - `ens-toolkit watch <names.csv>`
   - Basic batch operations

3. **Caching & Performance**
   - Redis caching integration (or in-memory for MVP)
   - Cache hit ratio monitoring
   - Basic metrics dashboard (Prometheus + Grafana or simple endpoint)

4. **Enhanced Documentation**
   - Write operations guide
   - CLI usage documentation
   - Security best practices (dry-run, simulation)

**Acceptance Criteria**:
- ✅ Write operations work on testnets with proper simulation
- ✅ CLI is installable and functional
- ✅ Caching reduces RPC calls by 70%+ for repeated queries
- ✅ Metrics endpoint provides basic observability

**Success Metrics**:
- CLI has 5+ active users
- Write operations tested successfully on testnets
- Cache hit ratio > 70% for demo traffic

---

### Milestone 3: CCIP-Read & Cross-Chain Resolution (Optional / Larger Grant)
**Grant Amount**: 0.5 - 1 ETH (or equivalent in USDC)

**Timeline**: 4-5 weeks (after Milestone 2)

**Deliverables**:

1. **CCIP-Read Client**
   - EIP-3668 implementation
   - Gateway orchestration with fallbacks
   - Response validation
   - Caching for CCIP responses

2. **Cross-Chain Resolution**
   - Resolve names across chains using CCIP-Read
   - Gateway endpoint configuration
   - Error handling and retries

3. **Indexer Integration**
   - The Graph subgraph integration (or custom indexer)
   - Historical record queries
   - Event watching (NameMigrated, NewResolver, etc.)

4. **Additional Chain Support**
   - Arbitrum adapter
   - Scroll adapter (if available)
   - Extensibility documentation

5. **Security Review**
   - Community testing period
   - Security best practices documentation
   - Audit preparation

**Acceptance Criteria**:
- ✅ CCIP-Read client successfully resolves cross-chain names
- ✅ Gateway fallbacks work correctly
- ✅ Indexer provides historical data queries
- ✅ At least 3 chains supported (Optimism, Base, +1)

**Success Metrics**:
- Cross-chain resolution latency < 500ms
- 3+ chains fully supported
- Community feedback incorporated

---

## Overall Project Success Metrics

### Adoption Metrics
- **Target**: 5+ unique dapps using SDK in first 6 months post-release
- **Target**: 50k+ ENS name resolutions via toolkit per month
- **Target**: 50+ GitHub stars, 10+ community PRs

### Technical Metrics
- **Cache hit ratio**: > 80% for demo traffic
- **Median resolution latency**: < 200ms for cached reads
- **Test coverage**: 80%+ for core SDK
- **Uptime**: 99%+ for demo frontend

### Community Metrics
- **Documentation**: Complete API docs, 5+ example projects
- **Community engagement**: Active GitHub discussions, responsive issue handling
- **Contributions**: 10+ external PRs in first 6 months

---

## Maintenance & Sustainability Plan

### Post-Grant Commitment
- **1-year maintenance**: Active bug fixes, security updates, and minor feature additions
- **Community handoff**: Clear documentation for new maintainers, contribution guidelines
- **Open governance**: Community-driven roadmap for future features

### Long-Term Vision
- Become the de-facto standard for ENS + L2 integration
- Support all major L2 rollups
- Integrate with ENSv2 protocol upgrades
- Community-maintained with clear governance model

---

## Risk Mitigation

### Technical Risks
- **ENSv2 Changes**: Modular architecture isolates protocol assumptions; versioned interfaces
- **CCIP Gateway Instability**: Multi-gateway configuration with caching and fallbacks
- **L2 Fragmentation**: Adapter pattern allows incremental support; start with 2 chains

### Adoption Risks
- **Developer Awareness**: Comprehensive documentation, examples, ENS Labs promotion
- **Competing Solutions**: First-mover advantage, focus on developer experience, open collaboration

---

## Budget Summary

| Milestone | Amount | Timeline | Status |
|-----------|--------|----------|--------|
| Milestone 1: MVP | 0.5 - 1 ETH | 4-6 weeks | Stage 1 |
| Milestone 2: Write + CLI | 0.5 ETH | 3-4 weeks | Stage 2 |
| Milestone 3: CCIP + Expansion | 0.5 - 1 ETH | 4-5 weeks | Optional |
| **Total** | **1.5 - 2.5 ETH** | **11-15 weeks** | |

*Note: Amounts are flexible based on ENS grant program guidelines. Project can proceed with minimal funding, but additional resources accelerate delivery.*

---

## Next Steps After Grant Approval

1. **Week 1**: Repository setup, CI/CD, development environment
2. **Week 2-3**: Core SDK implementation + Optimism adapter
3. **Week 4-5**: Base adapter + demo frontend
4. **Week 6**: Testing, documentation, npm publication
5. **Week 7+**: Milestone 2 (write operations + CLI)

---

**Proposal Date**: [Date]  
**Grant Program**: ENS Public Goods Builder (Technical Infra)  
**License**: MIT (open source)

