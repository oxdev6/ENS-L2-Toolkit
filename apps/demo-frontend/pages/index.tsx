import { useState, useEffect } from 'react';
import { EnsToolkit, ChainConfig } from '@ens-l2-toolkit/core';
import NameLookup from '../components/NameLookup';
import ResolverExplorer from '../components/ResolverExplorer';
import { Github, Zap, Shield, Layers } from 'lucide-react';

export default function Home() {
  const [toolkit, setToolkit] = useState<EnsToolkit | null>(null);
  const [activeTab, setActiveTab] = useState<'lookup' | 'resolver'>('lookup');

  useEffect(() => {
    const chains: ChainConfig[] = [
      {
        chainId: 1,
        name: 'Ethereum Mainnet',
        rpcUrls: ['https://eth.llamarpc.com', 'https://rpc.ankr.com/eth'],
        ensRegistryAddress: '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e',
      },
      {
        chainId: 8453,
        name: 'Base',
        rpcUrls: ['https://mainnet.base.org', 'https://base.llamarpc.com'],
        ensRegistryAddress: '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e', // Base uses mainnet ENS
      },
      {
        chainId: 10,
        name: 'Optimism',
        rpcUrls: ['https://mainnet.optimism.io', 'https://optimism.llamarpc.com'],
        ensRegistryAddress: '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e', // Optimism uses mainnet ENS
      },
    ];

    const toolkitInstance = new EnsToolkit({ chains });
    setToolkit(toolkitInstance);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50 backdrop-blur-sm bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">ENS + L2 Toolkit</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Multichain Resolver SDK
                </p>
              </div>
            </div>
            <a
              href="https://github.com/ens-l2-toolkit/ens-l2-toolkit"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="View on GitHub"
              title="View on GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
            Unified ENS Resolution
            <br />
            Across Layer 2 Networks
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Resolve and manage ENS names seamlessly across Optimism, Base, and other L2 rollups
            with a single, developer-friendly SDK.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="font-semibold mb-2">Lightning Fast</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Optimized resolution with intelligent caching and batch operations
            </p>
          </div>
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="font-semibold mb-2">Type Safe</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Full TypeScript support with comprehensive type definitions
            </p>
          </div>
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Layers className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="font-semibold mb-2">Multichain</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Support for multiple L2 networks with extensible architecture
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex gap-2 border-b border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setActiveTab('lookup')}
              className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
                activeTab === 'lookup'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Name Lookup
            </button>
            <button
              onClick={() => setActiveTab('resolver')}
              className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
                activeTab === 'resolver'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Resolver Explorer
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'lookup' && <NameLookup toolkit={toolkit} />}
          {activeTab === 'resolver' && <ResolverExplorer toolkit={toolkit} />}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-12 border-t border-slate-200 dark:border-slate-700">
        <div className="text-center text-sm text-slate-500 dark:text-slate-400">
          <p>
            Built with ❤️ for the ENS and L2 communities |{' '}
            <a
              href="https://github.com/ens-l2-toolkit/ens-l2-toolkit"
              className="text-primary-600 hover:text-primary-700 underline"
            >
              Open Source
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
