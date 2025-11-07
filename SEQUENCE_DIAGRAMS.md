# ENS + L2 Toolkit: Sequence Diagrams

## Read Flow: Resolve Name (Direct Chain)

```
Client App          SDK Core          Cache          Chain Adapter        RPC Provider
    |                  |                |                  |                    |
    | resolveName()    |                |                  |                    |
    |----------------->|                |                  |                    |
    |                  |                |                  |                    |
    |                  | Check Cache    |                  |                    |
    |                  |--------------->|                  |                    |
    |                  |                |                  |                    |
    |                  |<---------------| (miss)           |                    |
    |                  |                |                  |                    |
    |                  | Get Adapter    |                  |                    |
    |                  |--------------->|                  |                    |
    |                  |                |                  |                    |
    |                  |                | getResolver()    |                    |
    |                  |                |----------------->|                    |
    |                  |                |                  |                    |
    |                  |                |<-----------------| (resolver addr)    |
    |                  |                |                  |                    |
    |                  |                | addr(chainId)    |                    |
    |                  |                |----------------->|                    |
    |                  |                |                  |                    |
    |                  |                |<-----------------| (address)          |
    |                  |                |                  |                    |
    |                  |                | text(key)        |                    |
    |                  |                |----------------->|                    |
    |                  |                |                  |                    |
    |                  |                |<-----------------| (text records)     |
    |                  |                |                  |                    |
    |                  | Normalize      |                  |                    |
    |                  |<---------------|                  |                    |
    |                  |                |                  |                    |
    |                  | Store Cache    |                  |                    |
    |                  |--------------->|                  |                    |
    |                  |                |                  |                    |
    |<-----------------| (NameRecord)   |                  |                    |
```

## Read Flow: Resolve Name (CCIP-Read)

```
Client App          SDK Core          CCIP Client        Gateway            Chain Adapter        RPC Provider
    |                  |                  |                 |                      |                    |
    | resolveName()    |                  |                 |                      |                    |
    |----------------->|                  |                 |                      |                    |
    |                  | Check Cache      |                 |                      |                    |
    |                  | (miss)           |                 |                      |                      |
    |                  |                  |                 |                      |                    |
    |                  | Try Direct       |                 |                      |                    |
    |                  |----------------->|                 |                      |                    |
    |                  |                  |                 |                      | addr(chainId)      |
    |                  |                  |                 |                      |------------------->|
    |                  |                  |                 |                      |                    |
    |                  |                  |                 |                      |<-------------------| (OffchainLookup error)
    |                  |                  |                 |                      |                    |
    |                  |<-----------------|                 |                      |                    |
    |                  |                  |                 |                      |                    |
    |                  | Extract Gateway  |                 |                      |                    |
    |                  |----------------->|                 |                      |                    |
    |                  |                  |                 |                      |                    |
    |                  |                  | Call Gateway    |                      |                    |
    |                  |                  |---------------->|                      |                    |
    |                  |                  |                 |                      |                    |
    |                  |                  |<----------------| (response + proof)  |                    |
    |                  |                  |                 |                      |                    |
    |                  | Validate         |                 |                      |                    |
    |                  |<-----------------|                 |                      |                    |
    |                  |                  |                 |                      |                    |
    |                  | Replay Call      |                 |                      |                    |
    |                  |----------------->|                 |                      |                    |
    |                  |                  |                 |                      | addr(chainId)      |
    |                  |                  |                 |                      |------------------->|
    |                  |                  |                 |                      |                    |
    |                  |                  |                 |                      |<-------------------| (address)
    |                  |                  |                 |                      |                    |
    |                  | Normalize        |                 |                      |                    |
    |                  |<-----------------|                 |                      |                    |
    |                  |                  |                 |                      |                    |
    |                  | Store Cache      |                 |                      |                    |
    |                  |                  |                 |                      |                    |
    |<-----------------| (NameRecord)     |                 |                      |                    |
```

## Write Flow: Set Text Record

```
Client App          SDK Core          Chain Adapter        Signer (Wallet)        RPC Provider
    |                  |                  |                      |                      |
    | setTextRecord()  |                  |                      |                      |
    |----------------->|                  |                      |                      |
    |                  |                  |                      |                      |
    |                  | Build Tx         |                      |                      |
    |                  |----------------->|                      |                      |
    |                  |                  |                      |                      |
    |                  |                  | estimateGas()        |                      |
    |                  |                  |---------------------->|                      |
    |                  |                  |                      |                      |
    |                  |                  |<----------------------| (gas estimate)      |
    |                  |                  |                      |                      |
    |                  |<-----------------| (TxRequest)          |                      |
    |                  |                  |                      |                      |
    |                  | simulateTx()     |                      |                      |
    |                  |----------------->|                      |                      |
    |                  |                  |                      |                      |
    |                  |                  | eth_call             |                      |
    |                  |                  |---------------------->|                      |
    |                  |                  |                      |                      |
    |                  |                  |<----------------------| (simulation result) |
    |                  |                  |                      |                      |
    |                  |<-----------------| (success)            |                      |
    |                  |                  |                      |                      |
    |                  | Request Sign     |                      |                      |
    |                  |---------------------------------------->|                      |
    |                  |                  |                      |                      |
    |                  |                  |                      | User Approves        |
    |                  |                  |                      |                      |
    |                  |<----------------------------------------| (signed tx)          |
    |                  |                  |                      |                      |
    |                  | Broadcast        |                      |                      |
    |                  |----------------->|                      |                      |
    |                  |                  |                      |                      |
    |                  |                  | eth_sendRawTx        |                      |
    |                  |                  |---------------------->|                      |
    |                  |                  |                      |                      |
    |                  |                  |<----------------------| (tx hash)           |
    |                  |                  |                      |                      |
    |                  |<-----------------|                      |                      |
    |                  |                  |                      |                      |
    |                  | Watch Receipt    |                      |                      |
    |                  |----------------->|                      |                      |
    |                  |                  |                      |                      |
    |                  |                  | eth_getTxReceipt     |                      |
    |                  |                  |---------------------->|                      |
    |                  |                  |                      |                      |
    |                  |                  |<----------------------| (pending...)        |
    |                  |                  |                      |                      |
    |                  |                  | ... (polling) ...    |                      |
    |                  |                  |                      |                      |
    |                  |                  | eth_getTxReceipt     |                      |
    |                  |                  |---------------------->|                      |
    |                  |                  |                      |                      |
    |                  |                  |<----------------------| (confirmed)         |
    |                  |                  |                      |                      |
    |                  |<-----------------| (TxReceipt)          |                      |
    |                  |                  |                      |                      |
    |                  | Update Cache     |                      |                      |
    |                  |                  |                      |                      |
    |                  | Emit Event       |                      |                      |
    |                  |                  |                      |                      |
    |<-----------------| (TxReceipt)      |                      |                      |
```

## Batch Resolution Flow

```
Client App          SDK Core          Backend API          Cache          Chain Adapters        RPC Providers
    |                  |                  |                  |                  |                      |
    | resolveBatch()   |                  |                  |                  |                      |
    |----------------->|                  |                  |                  |                      |
    |                  |                  |                  |                  |                      |
    |                  | Check Cache      |                  |                  |                      |
    |                  |----------------->|                  |                  |                      |
    |                  |                  |                  |                  |                      |
    |                  |<-----------------| (partial hits)   |                  |                      |
    |                  |                  |                  |                  |                      |
    |                  |                  |                  |                  |                      |
    |                  | Batch Resolve    |                  |                  |                      |
    |                  | (misses only)    |                  |                  |                      |
    |                  |----------------->|                  |                  |                      |
    |                  |                  |                  |                  |                      |
    |                  |                  | Multicall         |                  |                      |
    |                  |                  |------------------>|                  |                      |
    |                  |                  |                  |                  |                      |
    |                  |                  |                  | Batch RPC Calls   |                      |
    |                  |                  |                  |------------------>|                      |
    |                  |                  |                  |                  |                      |
    |                  |                  |                  |<------------------| (batch results)     |
    |                  |                  |                  |                  |                      |
    |                  |                  |<-----------------|                  |                      |
    |                  |                  |                  |                  |                      |
    |                  |                  | Store Cache       |                  |                      |
    |                  |                  |----------------->|                  |                      |
    |                  |                  |                  |                  |                      |
    |                  | Merge Results    |                  |                  |                      |
    |                  |<-----------------|                  |                  |                      |
    |                  |                  |                  |                  |                      |
    |<-----------------| (NameRecord[])   |                  |                  |                      |
```

## Error Handling Flow

```
Client App          SDK Core          Chain Adapter        RPC Provider        Fallback RPC
    |                  |                  |                      |                      |
    | resolveName()    |                  |                      |                      |
    |----------------->|                  |                      |                      |
    |                  |                  |                      |                      |
    |                  | Try Primary RPC  |                      |                      |
    |                  |----------------->|                      |                      |
    |                  |                  |                      |                      |
    |                  |                  | RPC Call             |                      |
    |                  |                  |---------------------->|                      |
    |                  |                  |                      |                      |
    |                  |                  |<----------------------| (timeout/error)     |
    |                  |                  |                      |                      |
    |                  |<-----------------| (error)              |                      |
    |                  |                  |                      |                      |
    |                  | Retry Logic      |                      |                      |
    |                  | (exponential     |                      |                      |
    |                  |  backoff)        |                      |                      |
    |                  |                  |                      |                      |
    |                  | Try Fallback RPC |                      |                      |
    |                  |----------------->|                      |                      |
    |                  |                  |                      |                      |
    |                  |                  | RPC Call             |                      |
    |                  |                  |-------------------------------------------->|
    |                  |                  |                      |                      |
    |                  |                  |<--------------------------------------------| (success)
    |                  |                  |                      |                      |
    |                  |<-----------------| (result)             |                      |
    |                  |                  |                      |                      |
    |<-----------------| (NameRecord)     |                      |                      |
```

## Cache Invalidation Flow

```
Write Operation     SDK Core          Cache          Event Listener        Indexer
    |                  |                |                  |                    |
    | setTextRecord()  |                |                  |                    |
    |----------------->|                |                  |                    |
    |                  |                |                  |                    |
    |                  | ... (tx flow) ...                |                    |
    |                  |                |                  |                    |
    |                  | Tx Confirmed   |                  |                    |
    |                  |                |                  |                    |
    |                  | Invalidate     |                  |                    |
    |                  |---------------->|                  |                    |
    |                  |                |                  |                    |
    |                  |                | Delete Key       |                    |
    |                  |                |                  |                    |
    |                  | Emit Event     |                  |                    |
    |                  |---------------------------------->|                    |
    |                  |                |                  |                    |
    |                  |                |                  | Notify Subscribers |
    |                  |                |                  |------------------->|
    |                  |                |                  |                    |
    |                  |                |                  | Update Index       |
    |                  |                |                  |------------------->|
    |                  |                |                  |                    |
    |<-----------------| (complete)     |                  |                    |
```

---

## Notes

- **Timeouts**: All RPC calls have configurable timeouts (default 10s)
- **Retries**: Failed RPC calls retry with exponential backoff (max 3 retries)
- **Caching**: Cache TTL is configurable (default 1 hour for reads)
- **Error Propagation**: Errors are typed and include context (chain, operation, etc.)
- **Async Operations**: All operations are async/await for non-blocking execution

---

**Document Version**: 1.0  
**Last Updated**: [Date]

