import { useState } from 'react';
import { EnsToolkit } from '@ens-l2-toolkit/core';
import { useEnsResolver } from '@ens-l2-toolkit/react';
import { Loader2, AlertCircle, CheckCircle2, Copy, Info } from 'lucide-react';

interface ResolverExplorerProps {
  toolkit: EnsToolkit | null;
}

export default function ResolverExplorer({ toolkit }: ResolverExplorerProps) {
  const [name, setName] = useState<string>('');
  const [chainId, setChainId] = useState<number>(1);
  const [copied, setCopied] = useState<string | null>(null);

  const { data, loading, error } = useEnsResolver(toolkit, name || null, chainId);

  const copyToClipboard = async (text: string, id: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const chains = [
    { id: 1, name: 'Ethereum', icon: '💎' },
    { id: 8453, name: 'Base', icon: '🔵' },
    { id: 10, name: 'Optimism', icon: '🔴' },
  ];

  return (
    <div className="card animate-fade-in">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Info className="w-6 h-6 text-primary-600" />
          Resolver Explorer
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Explore resolver contract information for ENS names
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">ENS Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="alice.eth"
            className="input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Chain</label>
          <div className="grid grid-cols-3 gap-3">
            {chains.map((chain) => (
              <button
                key={chain.id}
                onClick={() => setChainId(chain.id)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  chainId === chain.id
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{chain.icon}</span>
                  <div className="text-left">
                    <div className="font-semibold">{chain.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Chain ID: {chain.id}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-red-900 dark:text-red-100">Error</div>
              <div className="text-sm text-red-700 dark:text-red-300 mt-1">
                {error.message}
              </div>
            </div>
          </div>
        )}

        {data && (
          <div className="mt-6 space-y-4 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold">Resolver Information</h3>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                Resolver Address
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm">{data.resolverAddress}</span>
                <button
                  onClick={() => copyToClipboard(data.resolverAddress, 'resolver')}
                  className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors"
                  aria-label="Copy resolver address"
                  title="Copy resolver address"
                >
                  <Copy
                    className={`w-4 h-4 ${copied === 'resolver' ? 'text-green-600' : ''}`}
                  />
                </button>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                Supported Interfaces
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div
                  className={`badge ${data.supports.addr ? 'badge-success' : 'badge-error'}`}
                >
                  {data.supports.addr ? '✓' : '✗'} Address
                </div>
                <div
                  className={`badge ${data.supports.text ? 'badge-success' : 'badge-error'}`}
                >
                  {data.supports.text ? '✓' : '✗'} Text
                </div>
                <div
                  className={`badge ${
                    data.supports.contentHash ? 'badge-success' : 'badge-error'
                  }`}
                >
                  {data.supports.contentHash ? '✓' : '✗'} Content Hash
                </div>
                <div
                  className={`badge ${data.supports.ccipRead ? 'badge-success' : 'badge-error'}`}
                >
                  {data.supports.ccipRead ? '✓' : '✗'} CCIP-Read
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                Implementation
              </div>
              <div className="font-semibold">{data.implementation}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

