# Why ENS Resolution Wasn't Showing Results

## The Problem

Most ENS names are registered on **Ethereum Mainnet** (chain ID: 1), not on Layer 2 networks like Base or Optimism.

When you tried to resolve names on Base or Optimism:
- The SDK was querying those L2 networks
- But the ENS names don't exist on those chains
- Result: "No resolver found" errors

## The Solution

I've added **Ethereum Mainnet support** to the toolkit:

### Changes Made:

1. ✅ **Added Ethereum Adapter** - New `EthereumAdapter` for mainnet
2. ✅ **Updated UI** - Added Ethereum as the first chain option
3. ✅ **Set Default Chain** - Changed default from Base (8453) to Ethereum (1)
4. ✅ **Better Error Messages** - Added helpful tips when resolution fails
5. ✅ **Multiple RPC Endpoints** - Added fallback RPC URLs for reliability

### How to Use:

1. **Select Ethereum** as the chain (default)
2. **Enter a real ENS name** like:
   - `vitalik.eth`
   - `ens.eth`
   - `alice.eth`
   - Any registered ENS name

3. **Click or press Enter** to resolve

### Why L2s Don't Work (Yet):

- Base and Optimism use the **same ENS registry** as mainnet
- But they need to query it through **mainnet RPC**, not L2 RPC
- Future: CCIP-Read will enable cross-chain resolution
- For now: Use Ethereum mainnet to resolve names

## Testing

Try these popular ENS names on Ethereum mainnet:
- `vitalik.eth` - Vitalik Buterin
- `ens.eth` - ENS Labs
- `nick.eth` - Nick Johnson (ENS creator)
- `alice.eth` - Common test name

The app should now successfully resolve these names! 🎉

---

**Status**: ✅ **Fixed - Now works with Ethereum mainnet!**

