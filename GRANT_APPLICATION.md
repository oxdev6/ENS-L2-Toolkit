# ENS + L2 Toolkit: Grant Application (ENS PG Builder Portal)

## Project Title
**ENS + L2 Toolkit: A Multichain Resolver SDK for Developers**

---

## Short Description (150 words max)

An open-source TypeScript SDK that provides a unified API for ENS name resolution and management across Layer 2 rollups (Optimism, Base, and extensible to others). Includes React hooks, CLI tools, and a demo dashboard to accelerate ENSv2 adoption and reduce developer friction.

As ENSv2 moves to L2s, each rollup has different implementations, forcing developers to write custom code for each chain. This toolkit bridges that gap with:
- Unified resolution API across all L2s
- React hooks for dapp integration
- CLI tools for batch operations
- Chain adapters (Optimism + Base initially)
- CCIP-Read integration for cross-chain resolution

**Impact**: Reduces ENS integration from days to hours, accelerates ENSv2 adoption, and provides MIT-licensed public good tooling.

---

## Problem Statement

ENSv2 is transitioning to Layer 2 rollups to reduce gas costs and expand usability. However, this creates a critical infrastructure gap:

1. **Fragmented L2 Implementations**: Each rollup (Optimism, Base, Arbitrum, etc.) handles ENS resolution differently, with varying contract interfaces and RPC requirements.

2. **Developer Friction**: Developers must understand chain-specific resolver contracts, implement custom resolution logic for each L2, and handle CCIP-Read gateway configurations manually.

3. **Missing Abstraction Layer**: While infrastructure exists (CCIP-Read gateways, ENS.js for mainnet), there's no unified SDK that abstracts ENS operations across multiple L2s.

4. **Slow ENSv2 Adoption**: Without developer-friendly tooling, the ecosystem is slower to adopt ENSv2 features.

**Why This Matters Now**: ENSv2 is actively rolling out, L2 adoption is accelerating, and the gap between infrastructure and developer experience is widening.

---

## Solution

A lightweight, modular TypeScript SDK with:

### Core Components
- **SDK Package** (`@ens-l2-toolkit/core`): Chain-agnostic resolution functions, address-to-name lookups, resolver abstraction
- **React Hooks** (`@ens-l2-toolkit/react`): `useEnsName`, `useEnsAddress`, `useEnsResolver` with built-in caching
- **CLI Tools** (`@ens-l2-toolkit/cli`): Batch resolution, resolver sync, chain configuration
- **Chain Adapters**: Pluggable adapters for Optimism, Base, and extensible architecture

### Key Features
- Unified API hiding chain differences
- TypeScript-first with full type safety
- CCIP-Read integration for cross-chain resolution
- Optional backend for caching and batching
- Demo dashboard for testing and debugging

### Technical Approach
- **Language**: TypeScript with strict type checking
- **License**: MIT (open source, public good)
- **Testing**: 80%+ coverage, integration tests on testnets
- **Documentation**: TypeDoc API docs + usage examples

---

## Deliverables & Milestones

### Milestone 1: MVP Core SDK (Stage 1)
**Timeline**: 4-6 weeks  
**Grant Amount**: 0.5 - 1 ETH

**Deliverables**:
1. ✅ Core SDK package (`@ens-l2-toolkit/core@0.1.0`) published to npm
   - Core API: `resolveName()`, `lookupAddress()`, `getResolver()`
   - TypeScript interfaces: `NameRecord`, `ResolverInfo`, `ChainConfig`
   - Chain abstraction layer with `IChainAdapter` interface

2. ✅ Chain adapters for Optimism and Base
   - Fully implemented and tested
   - Unit tests (80%+ coverage)
   - Integration tests on testnets

3. ✅ Demo frontend deployed to Vercel
   - Name lookup page showing normalized `NameRecord`
   - Resolver explorer view
   - Integration examples (React snippets)

4. ✅ Documentation
   - Public GitHub repository with MIT license
   - README with installation and quick start
   - API documentation (TypeDoc)
   - 1 tutorial: example app integration guide
   - Contribution guidelines

5. ✅ Testing & Quality
   - CI/CD pipeline (GitHub Actions)
   - All tests passing

**Acceptance Criteria**:
- SDK resolves ENS names on Optimism and Base testnets
- Demo frontend successfully displays `NameRecord` for test names
- All tests pass in CI
- Package published to npm and installable
- Documentation is clear and complete

**Success Metrics**:
- Package has 10+ downloads/week within first month
- Demo receives 50+ unique visitors
- Repository has 20+ stars

---

### Milestone 2: Write Operations & CLI
**Timeline**: 3-4 weeks (after Milestone 1)  
**Grant Amount**: 0.5 ETH

**Deliverables**:
1. ✅ Write operations
   - `setTextRecord()` with transaction building
   - `setAddr()` for setting address records
   - `simulateTx()` for dry-run safety
   - `estimateGas()` for gas estimation
   - Signer integration (ethers.js compatible)

2. ✅ CLI package (`@ens-l2-toolkit/cli`)
   - `ens-toolkit resolve <name> --chain <chainId>`
   - `ens-toolkit set-text <name> <key> <value> --signer <wallet>`
   - `ens-toolkit watch <names.csv>`
   - Basic batch operations

3. ✅ Caching & Performance
   - Redis caching integration (or in-memory for MVP)
   - Cache hit ratio monitoring
   - Basic metrics dashboard

4. ✅ Enhanced documentation
   - Write operations guide
   - CLI usage documentation
   - Security best practices

**Acceptance Criteria**:
- Write operations work on testnets with proper simulation
- CLI is installable and functional
- Caching reduces RPC calls by 70%+ for repeated queries
- Metrics endpoint provides basic observability

---

### Milestone 3: CCIP-Read & Cross-Chain Resolution (Optional)
**Timeline**: 4-5 weeks (after Milestone 2)  
**Grant Amount**: 0.5 - 1 ETH

**Deliverables**:
1. ✅ CCIP-Read client
   - EIP-3668 implementation
   - Gateway orchestration with fallbacks
   - Response validation
   - Caching for CCIP responses

2. ✅ Cross-chain resolution
   - Resolve names across chains using CCIP-Read
   - Gateway endpoint configuration
   - Error handling and retries

3. ✅ Additional chain support
   - Arbitrum adapter
   - Scroll adapter (if available)

4. ✅ Security review
   - Community testing period
   - Security best practices documentation

**Acceptance Criteria**:
- CCIP-Read client successfully resolves cross-chain names
- Gateway fallbacks work correctly
- At least 3 chains supported (Optimism, Base, +1)

---

## Public Good Impact

### Direct Benefits
1. **Developer Productivity**: Reduces ENS integration from days to hours
2. **ENSv2 Adoption**: Lowers barrier to entry, accelerates ecosystem growth
3. **Cross-Chain UX**: Enables seamless ENS experiences across rollups
4. **Open Source**: MIT-licensed, community-driven, no vendor lock-in

### Ecosystem Alignment
- **ENS Labs Roadmap**: Directly supports ENSv2 rollout and L2 expansion
- **L2 Ecosystem**: Benefits all rollups by standardizing ENS integration patterns
- **Dapp Developers**: Enables faster feature development and better UX
- **End Users**: Improves wallet and dapp experiences with consistent ENS resolution

### Success Metrics (6 months post-release)
- **Adoption**: 5+ unique dapps using SDK, 50k+ name resolutions/month
- **Technical**: Cache hit ratio > 80%, median latency < 200ms
- **Community**: 50+ GitHub stars, 10+ external PRs

---

## Maintenance & Sustainability

### Post-Grant Commitment
- **1-year maintenance**: Active bug fixes, security updates, minor features
- **Community handoff**: Clear documentation for new maintainers
- **Open governance**: Community-driven roadmap

### Long-Term Vision
Become the de-facto standard for ENS + L2 integration, similar to how `wagmi` became standard for Ethereum interactions.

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

| Milestone | Amount | Timeline |
|-----------|--------|----------|
| Milestone 1: MVP | 0.5 - 1 ETH | 4-6 weeks |
| Milestone 2: Write + CLI | 0.5 ETH | 3-4 weeks |
| Milestone 3: CCIP + Expansion | 0.5 - 1 ETH | 4-5 weeks |
| **Total** | **1.5 - 2.5 ETH** | **11-15 weeks** |

*Note: Amounts are flexible based on ENS grant program guidelines.*

---

## Team & Experience

[Fill in your details]
- Technical background with ENS, L2s, TypeScript, React
- Open source contributions
- Previous grants or projects
- Availability and commitment

---

## Related Work

- **ENS.js**: Official ENS SDK (mainnet-focused, ENSv1)
- **wagmi**: Ethereum React hooks (general purpose, not ENS-specific)
- **CCIP-Read Gateways**: ENS Labs infrastructure (requires SDK layer)
- **Open L2 Bridge Toolkit**: Bridge monitoring (different use case)

**Differentiation**: This toolkit focuses specifically on multichain ENS resolution with L2 adapters, providing the missing abstraction layer between CCIP-Read infrastructure and developer applications.

---

## Next Steps

1. **Grant Approval**: Receive feedback and approval
2. **Kickoff**: Set up repository, CI/CD, development environment
3. **Community Engagement**: Announce project, gather early feedback
4. **Iterative Development**: Ship MVP, gather feedback, iterate
5. **Launch**: Publish v1.0.0, promote to ENS and L2 communities

---

## Contact

- **GitHub**: [your-username]
- **Email**: [your-email]
- **Twitter/Discord**: [your-handles]
- **Repository**: https://github.com/ens-l2-toolkit/ens-l2-toolkit

---

**Proposal Date**: [Date]  
**Grant Program**: ENS Public Goods Builder (Technical Infra)  
**License**: MIT (open source)

