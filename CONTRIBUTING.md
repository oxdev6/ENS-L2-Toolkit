# Contributing to ENS + L2 Toolkit

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/ens-l2-toolkit.git`
3. Install dependencies: `pnpm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development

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

### Project Structure

- `packages/sdk/` - Core SDK
- `packages/react/` - React hooks
- `packages/cli/` - CLI tools
- `apps/demo-frontend/` - Demo application

### Adding a New Chain Adapter

1. Create a new adapter in `packages/sdk/src/adapters/`
2. Extend `BaseChainAdapter`
3. Implement all required methods
4. Add tests
5. Update documentation

### Code Style

- Use TypeScript with strict mode
- Follow ESLint rules
- Use Prettier for formatting
- Write tests for new features
- Update documentation

## Submitting Changes

1. Make sure all tests pass: `pnpm test`
2. Ensure code is formatted: `pnpm lint`
3. Commit your changes: `git commit -m "Add feature"`
4. Push to your fork: `git push origin feature/your-feature-name`
5. Open a Pull Request

## Pull Request Guidelines

- Provide a clear description of changes
- Reference any related issues
- Ensure all CI checks pass
- Request review from maintainers

## Code of Conduct

Be respectful and constructive in all interactions.

## Questions?

Open an issue or start a discussion on GitHub.

