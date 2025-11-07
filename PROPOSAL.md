# ENS + L2 Toolkit: A Multichain Resolver SDK for Developers

## Title & Summary

**Project Name:** ENS + L2 Toolkit (Multichain Resolver SDK)  
**Grant Program:** ENS Public Goods Builder (Technical Infra)  
**Proposal Type:** Developer Tooling & Infrastructure

### Executive Summary

The ENS + L2 Toolkit is an open-source TypeScript SDK that provides a unified, developer-friendly abstraction layer for ENS name resolution and management across Layer 2 rollups. As ENS evolves toward ENSv2 with native L2 support, developers face fragmented implementations across Optimism, Base, Arbitrum, Scroll, and other rollups. This toolkit bridges that gap by offering consistent APIs, React hooks, and CLI tools that abstract away chain-specific complexity, enabling faster ENSv2 adoption and better cross-rollup user experiences.

---

## Problem Statement

### The Current State

ENS is transitioning to ENSv2, where name registration and resolution move to Layer 2 rollups to reduce gas costs and expand usability. However, this transition has created a critical infrastructure gap:

1. **Fragmented L2 Implementations**: Each L2 rollup (Optimism, Base, Arbitrum, Scroll, zkSync, etc.) handles ENS resolution differently, with varying contract interfaces, RPC requirements, and resolution patterns.

2. **Developer Friction**: Developers building wallets, dapps, or smart contracts that need ENS integration must:
   - Understand chain-specific ENS resolver contracts
   - Implement custom resolution logic for each L2
   - Handle CCIP-Read gateway configurations manually
   - Write boilerplate code for cross-chain name lookups

3. **Missing Abstraction Layer**: While infrastructure components exist (CCIP-Read gateways, ENS.js for mainnet), there's no unified SDK that abstracts ENS operations across multiple L2s, forcing developers to reinvent the wheel.

4. **Slow ENSv2 Adoption**: Without developer-friendly tooling, the ecosystem is slower to adopt ENSv2 features, limiting the network effects and utility of the ENS upgrade.

### Why This Matters Now

- ENSv2 is actively rolling out, creating immediate need for developer tooling
- L2 adoption is accelerating, with more dapps deploying cross-chain
- The gap between infrastructure (CCIP-Read) and developer experience is widening
- Early tooling will shape how the ecosystem adopts ENSv2

---

## Solution Overview

### Core Architecture

The ENS + L2 Toolkit provides a lightweight, modular SDK that:

1. **Unified Resolution API**: Single interface for resolving ENS names across all supported L2s
2. **Chain Abstraction**: Automatically handles chain-specific resolver contracts and RPC endpoints
3. **CCIP-Read Integration**: Seamlessly integrates with ENS Labs' CCIP-Read gateways for cross-chain resolution
4. **Developer Experience**: TypeScript-first with full type safety, React hooks, and CLI tools

### Key Components

#### 1. Core SDK (`@ens-l2-toolkit/core`)
- Chain-agnostic resolution functions
- Address-to-name and name-to-address lookups
- Multi-chain batch resolution
- Resolver contract abstraction layer

#### 2. React Hooks (`@ens-l2-toolkit/react`)
- `useEnsName(chainId, address)` - Resolve address to ENS name
- `useEnsAddress(chainId, name)` - Resolve ENS name to address
- `useEnsResolver(chainId, name)` - Get resolver contract details
- Built-in caching and error handling

#### 3. CLI Tools (`@ens-l2-toolkit/cli`)
- Batch record management across chains
- Resolver sync utilities (L1 ↔ L2)
- Chain configuration helpers

#### 4. Chain Adapters
- Optimism adapter (initial focus)
- Base adapter (initial focus)
- Extensible architecture for additional L2s

### Technical Approach

- **Language**: TypeScript with strict type checking
- **Package Manager**: npm with workspace support
- **Testing**: Comprehensive unit tests + integration tests against testnets
- **Documentation**: TypeDoc API docs + usage examples
- **License**: MIT (open source, public good)

---

## Deliverables & Milestones

### Phase 1: MVP (Months 1-2)
**Goal**: Functional SDK for Optimism + Base with core resolution capabilities

- [ ] Core SDK package with chain abstraction layer
- [ ] Optimism resolver adapter implementation
- [ ] Base resolver adapter implementation
- [ ] Basic resolution functions (name ↔ address)
- [ ] TypeScript types and interfaces
- [ ] Unit test suite (80%+ coverage)
- [ ] Basic documentation and README

**Deliverable**: `@ens-l2-toolkit/core@0.1.0` published to npm

### Phase 2: React Integration (Month 2-3)
**Goal**: Developer-friendly React hooks for dapp integration

- [ ] React hooks package (`@ens-l2-toolkit/react`)
- [ ] `useEnsName` hook with caching
- [ ] `useEnsAddress` hook with caching
- [ ] `useEnsResolver` hook
- [ ] Error boundary integration examples
- [ ] React example dapp (Next.js)
- [ ] Integration tests with React Testing Library

**Deliverable**: `@ens-l2-toolkit/react@0.1.0` + example dapp repository

### Phase 3: CLI & Advanced Features (Month 3-4)
**Goal**: Batch operations and developer utilities

- [ ] CLI package (`@ens-l2-toolkit/cli`)
- [ ] Batch resolution commands
- [ ] Resolver sync tool (L1 ↔ L2)
- [ ] Chain configuration helpers
- [ ] CLI documentation
- [ ] Video tutorial/walkthrough

**Deliverable**: `@ens-l2-toolkit/cli@0.1.0` + tutorial content

### Phase 4: Expansion & Polish (Month 4-5)
**Goal**: Additional L2 support and production readiness

- [ ] Arbitrum adapter
- [ ] Scroll adapter (if available)
- [ ] Performance optimizations
- [ ] Comprehensive documentation site
- [ ] Migration guide from ENS.js
- [ ] Community feedback integration

**Deliverable**: Production-ready v1.0.0 release

### Success Metrics

- **Adoption**: 50+ GitHub stars, 10+ projects using the SDK
- **Quality**: 80%+ test coverage, zero critical bugs in production
- **Documentation**: Complete API docs, 5+ example projects
- **Community**: Active GitHub discussions, responsive issue handling

---

## Public Good Impact

### Direct Benefits

1. **Developer Productivity**: Reduces integration time from days to hours for ENS + L2 projects
2. **ENSv2 Adoption**: Lowers barrier to entry, accelerating ecosystem adoption
3. **Cross-Chain UX**: Enables seamless ENS experiences across rollups
4. **Open Source**: MIT-licensed, community-driven, no vendor lock-in

### Ecosystem Alignment

- **ENS Labs Roadmap**: Directly supports ENSv2 rollout and L2 expansion
- **L2 Ecosystem**: Benefits all rollups by standardizing ENS integration patterns
- **Dapp Developers**: Enables faster feature development and better UX
- **End Users**: Improves wallet and dapp experiences with consistent ENS resolution

### Long-Term Vision

This toolkit becomes the de-facto standard for ENS + L2 integration, similar to how `wagmi` became standard for Ethereum interactions. It creates a foundation for:
- Advanced ENS features (subdomains, reverse resolution, etc.)
- Multi-chain identity systems
- Cross-rollup name portability
- Future ENS protocol improvements

### Sustainability

- Open source with clear contribution guidelines
- Modular architecture allows community contributions
- Documentation-first approach ensures long-term maintainability
- Designed to evolve with ENSv2 and new L2 rollups

---

## Budget

### Grant Request: $15,000 - $25,000

**Breakdown** (if applicable):

- **Development Time**: 4-5 months part-time (20-30 hours/week)
- **Infrastructure**: Testnet RPC costs, CI/CD setup (~$500)
- **Documentation & Examples**: Time for comprehensive docs (~$2,000 value)
- **Community Engagement**: Issue triage, PR reviews, community support

**Note**: Budget is flexible based on grant program guidelines. The project can proceed with minimal funding, but additional resources would accelerate delivery and quality.

### Alternative: In-Kind Contributions

If direct funding isn't available, we'd welcome:
- Technical review from ENS Labs team
- Early access to ENSv2 testnets
- Promotion through ENS channels
- Integration testing support

---

## Team & Experience

### Technical Background

- [Your relevant experience with ENS, L2s, TypeScript, React, etc.]
- [Open source contributions, previous grants, etc.]
- [Specific expertise that makes you qualified for this project]

### Commitment

- [Your availability and timeline]
- [How you'll maintain the project post-grant]
- [Community engagement plan]

---

## Risks & Mitigation

### Technical Risks

- **ENSv2 Changes**: Protocol updates could require SDK changes
  - *Mitigation*: Close collaboration with ENS Labs, modular architecture for easy updates

- **L2 Fragmentation**: Each L2 may have unique requirements
  - *Mitigation*: Adapter pattern allows incremental support, start with 2 L2s (Optimism + Base)

- **CCIP-Read Complexity**: Gateway configuration could be challenging
  - *Mitigation*: Abstract away complexity, provide sensible defaults, clear error messages

### Adoption Risks

- **Developer Awareness**: Tooling may not reach target audience
  - *Mitigation*: Documentation, examples, community engagement, ENS Labs promotion

- **Competing Solutions**: Other projects may emerge
  - *Mitigation*: First-mover advantage, focus on developer experience, open source collaboration

---

## Next Steps

1. **Grant Approval**: Receive feedback and approval from ENS PG program
2. **Kickoff**: Set up repository, CI/CD, and development environment
3. **Community Engagement**: Announce project, gather early feedback
4. **Iterative Development**: Ship MVP, gather feedback, iterate
5. **Launch**: Publish v1.0.0, promote to ENS and L2 communities

---

## Appendix

### Related Work

- **ENS.js**: Official ENS SDK (mainnet-focused, ENSv1)
- **wagmi**: Ethereum React hooks (general purpose, not ENS-specific)
- **CCIP-Read Gateways**: ENS Labs infrastructure (requires SDK layer)
- **Open L2 Bridge Toolkit**: Bridge monitoring (different use case)

### Technical References

- ENSv2 Documentation: [links]
- CCIP-Read Specification: [links]
- L2 Resolver Contracts: [links]

### Contact

- GitHub: [your-username]
- Email: [your-email]
- Twitter/Discord: [your-handles]

---

**Proposal Date**: [Date]  
**Status**: Draft for Review

