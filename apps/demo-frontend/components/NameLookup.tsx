import { useState } from 'react';
import { EnsToolkit } from '@ens-l2-toolkit/core';
import { useEnsResolveName } from '@ens-l2-toolkit/react';
import { Search, Loader2, AlertCircle, CheckCircle2, Copy, ExternalLink } from 'lucide-react';

interface NameLookupProps {
  toolkit: EnsToolkit | null;
}

export default function NameLookup({ toolkit }: NameLookupProps) {
  const [name, setName] = useState<string>('');
  const [chainId, setChainId] = useState<number>(1);
  const [copied, setCopied] = useState<string | null>(null);

  const { data, loading, error, refetch } = useEnsResolveName(
    toolkit,
    name || null,
    { chainId }
  );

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
          <Search className="w-6 h-6 text-primary-600" />
          ENS Name Lookup
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Resolve ENS names across Layer 2 networks
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            ENS Name
          </label>
          <div className="relative">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="alice.eth"
              className="input pr-10"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && name) {
                  refetch();
                }
              }}
            />
            {loading && (
              <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary-600 animate-spin" />
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Chain
          </label>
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

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3 animate-slide-up">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-semibold text-red-900 dark:text-red-100">Error</div>
              <div className="text-sm text-red-700 dark:text-red-300 mt-1">
                {error.message}
              </div>
              <div className="text-xs text-red-600 dark:text-red-400 mt-2">
                💡 Tip: Most ENS names are registered on Ethereum mainnet. Try selecting &quot;Ethereum&quot; as the chain.
              </div>
            </div>
          </div>
        )}

        {data && (
          <div className="mt-6 space-y-4 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold">Name Record</h3>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Name</div>
                <div className="font-mono font-semibold text-lg">{data.name}</div>
              </div>

              {data.resolver && (
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                    Resolver Address
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">{data.resolver}</span>
                    <button
                      onClick={() => copyToClipboard(data.resolver!, 'resolver')}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors"
                      aria-label="Copy resolver address"
                      title="Copy resolver address"
                    >
                      <Copy className={`w-4 h-4 ${copied === 'resolver' ? 'text-green-600' : ''}`} />
                    </button>
                  </div>
                </div>
              )}

              {Object.keys(data.addrRecords).length > 0 && (
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                    Address Records
                  </div>
                  <div className="space-y-2">
                    {Object.entries(data.addrRecords).map(([chainId, address]) => (
                      <div
                        key={chainId}
                        className="flex items-center justify-between p-2 bg-white dark:bg-slate-800 rounded"
                      >
                        <div>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            Chain {chainId}:
                          </span>
                          <span className="font-mono text-sm ml-2">{address}</span>
                        </div>
                        <div className="flex gap-1">
                          <button
                            onClick={() => copyToClipboard(String(address), `addr-${chainId}`)}
                            className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors"
                            aria-label={`Copy address for chain ${chainId}`}
                            title={`Copy address for chain ${chainId}`}
                          >
                            <Copy
                              className={`w-4 h-4 ${
                                copied === `addr-${chainId}` ? 'text-green-600' : ''
                              }`}
                            />
                          </button>
                          <a
                            href={`https://basescan.org/address/${String(address)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors"
                            aria-label={`View address ${String(address)} on block explorer`}
                            title={`View address on block explorer`}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {Object.keys(data.textRecords).length > 0 && (
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                    Text Records
                  </div>
                  <div className="space-y-2">
                    {Object.entries(data.textRecords).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-start justify-between p-2 bg-white dark:bg-slate-800 rounded"
                      >
                        <div className="flex-1">
                          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                            {key}:
                          </span>
                          <div className="mt-1 text-sm break-words">{value}</div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(value, `text-${key}`)}
                          className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors ml-2 flex-shrink-0"
                          aria-label={`Copy text record value for ${key}`}
                          title={`Copy text record value for ${key}`}
                        >
                          <Copy
                            className={`w-4 h-4 ${
                              copied === `text-${key}` ? 'text-green-600' : ''
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {Object.keys(data.addrRecords).length === 0 &&
                Object.keys(data.textRecords).length === 0 && (
                  <div className="p-4 text-center text-slate-500 dark:text-slate-400">
                    No records found for this name
                  </div>
                )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

