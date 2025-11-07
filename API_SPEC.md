# ENS + L2 Toolkit: Backend API Specification

## Overview

This document describes the optional backend API for the ENS + L2 Toolkit. The backend provides caching, batching, monitoring, and a stable HTTP interface for frontend/CLI clients. The SDK can operate in "pure client" mode without the backend.

**Base URL**: `https://api.ens-l2-toolkit.com/api/v1` (example)

**Authentication**: None required for read operations. Write operations require wallet signature (handled client-side).

**Content-Type**: `application/json`

---

## OpenAPI 3.0 Specification

```yaml
openapi: 3.0.3
info:
  title: ENS + L2 Toolkit API
  version: 1.0.0
  description: Backend API for ENS name resolution and management across L2 rollups
  contact:
    name: ENS + L2 Toolkit
    url: https://github.com/ens-l2-toolkit

servers:
  - url: https://api.ens-l2-toolkit.com/api/v1
    description: Production
  - url: https://api-staging.ens-l2-toolkit.com/api/v1
    description: Staging

paths:
  /resolve/{name}:
    get:
      summary: Resolve ENS name to address and records
      operationId: resolveName
      tags:
        - Resolution
      parameters:
        - name: name
          in: path
          required: true
          schema:
            type: string
          example: alice.eth
          description: ENS name to resolve
        - name: chainId
          in: query
          schema:
            type: integer
          example: 8453
          description: Chain ID to resolve on (default: name's primary chain)
        - name: preferCCIP
          in: query
          schema:
            type: boolean
            default: false
          description: Prefer CCIP-Read for cross-chain resolution
      responses:
        '200':
          description: Name resolved successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/NameRecord'
        '404':
          description: Name not found or not resolvable
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

  /resolve/batch:
    post:
      summary: Batch resolve multiple ENS names
      operationId: resolveBatch
      tags:
        - Resolution
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                names:
                  type: array
                  items:
                    type: string
                  example: ["alice.eth", "bob.eth", "charlie.eth"]
                chainId:
                  type: integer
                  example: 8453
      responses:
        '200':
          description: Batch resolution results
          content:
            application/json:
              schema:
                type: object
                properties:
                  results:
                    type: array
                    items:
                      $ref: '#/components/schemas/NameRecord'
                  errors:
                    type: array
                    items:
                      type: object
                      properties:
                        name:
                          type: string
                        error:
                          type: string

  /lookup/{address}:
    get:
      summary: Lookup ENS name for address (reverse resolution)
      operationId: lookupAddress
      tags:
        - Resolution
      parameters:
        - name: address
          in: path
          required: true
          schema:
            type: string
          example: "0x1234567890123456789012345678901234567890"
        - name: chainId
          in: query
          schema:
            type: integer
          example: 8453
      responses:
        '200':
          description: Name found
          content:
            application/json:
              schema:
                type: object
                properties:
                  name:
                    type: string
                    example: alice.eth
        '404':
          description: No name found for address
        '500':
          description: Internal server error

  /resolver/{name}:
    get:
      summary: Get resolver information for a name
      operationId: getResolver
      tags:
        - Resolver
      parameters:
        - name: name
          in: path
          required: true
          schema:
            type: string
        - name: chainId
          in: query
          schema:
            type: integer
      responses:
        '200':
          description: Resolver information
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ResolverInfo'
        '404':
          description: Name or resolver not found

  /chains:
    get:
      summary: List supported chains
      operationId: listChains
      tags:
        - Configuration
      responses:
        '200':
          description: List of supported chains
          content:
            application/json:
              schema:
                type: object
                properties:
                  chains:
                    type: array
                    items:
                      $ref: '#/components/schemas/ChainConfig'

  /health:
    get:
      summary: Health check endpoint
      operationId: healthCheck
      tags:
        - System
      responses:
        '200':
          description: Service is healthy
          content:
            application/json:
              schema:
                type: object
                properties:
                  status:
                    type: string
                    example: healthy
                  timestamp:
                    type: integer
                  services:
                    type: object
                    properties:
                      cache:
                        type: string
                      rpc:
                        type: object
                        additionalProperties:
                          type: string

  /metrics:
    get:
      summary: Prometheus metrics endpoint
      operationId: getMetrics
      tags:
        - System
      responses:
        '200':
          description: Prometheus metrics
          content:
            text/plain:
              schema:
                type: string

components:
  schemas:
    NameRecord:
      type: object
      properties:
        name:
          type: string
          example: alice.eth
        owner:
          type: string
          nullable: true
          example: "0x1234567890123456789012345678901234567890"
        resolver:
          type: string
          nullable: true
        textRecords:
          type: object
          additionalProperties:
            type: string
          example:
            description: "Alice's ENS name"
            url: "https://alice.example.com"
        addrRecords:
          type: object
          additionalProperties:
            type: string
          example:
            "1": "0x1234567890123456789012345678901234567890"
            "8453": "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd"
        contentHash:
          type: string
          nullable: true
        ttl:
          type: integer
          nullable: true
        lastUpdatedAt:
          type: integer
          nullable: true

    ResolverInfo:
      type: object
      properties:
        resolverAddress:
          type: string
        supports:
          type: object
          properties:
            addr:
              type: boolean
            text:
              type: boolean
            contentHash:
              type: boolean
            ccipRead:
              type: boolean
        implementation:
          type: string

    ChainConfig:
      type: object
      properties:
        chainId:
          type: integer
        name:
          type: string
        rpcUrls:
          type: array
          items:
            type: string
        ensRegistryAddress:
          type: string
          nullable: true
        ccipGateway:
          type: string
          nullable: true

    Error:
      type: object
      properties:
        error:
          type: string
        message:
          type: string
        code:
          type: integer
        details:
          type: object
```

---

## JSON Schema Definitions

### NameRecord

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "description": "ENS name (e.g., 'alice.eth')"
    },
    "owner": {
      "type": ["string", "null"],
      "description": "Owner address on the canonical chain"
    },
    "resolver": {
      "type": ["string", "null"],
      "description": "Resolver contract address"
    },
    "textRecords": {
      "type": "object",
      "additionalProperties": {
        "type": "string"
      },
      "description": "Text records (key -> value)"
    },
    "addrRecords": {
      "type": "object",
      "additionalProperties": {
        "type": "string"
      },
      "description": "Address records (chainId -> address)"
    },
    "contentHash": {
      "type": ["string", "null"],
      "description": "Content hash (IPFS, Swarm, etc.)"
    },
    "ttl": {
      "type": ["integer", "null"],
      "description": "Time to live (seconds)"
    },
    "lastUpdatedAt": {
      "type": ["integer", "null"],
      "description": "Unix timestamp of last onchain change"
    }
  },
  "required": ["name"]
}
```

### ResolverInfo

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "resolverAddress": {
      "type": "string",
      "description": "Resolver contract address"
    },
    "supports": {
      "type": "object",
      "properties": {
        "addr": { "type": "boolean" },
        "text": { "type": "boolean" },
        "contentHash": { "type": "boolean" },
        "ccipRead": { "type": "boolean" }
      }
    },
    "implementation": {
      "type": "string",
      "description": "Resolver contract type/implementation"
    }
  },
  "required": ["resolverAddress", "supports"]
}
```

### ChainConfig

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "chainId": {
      "type": "integer",
      "description": "Chain ID"
    },
    "name": {
      "type": "string",
      "description": "Chain name (e.g., 'Base', 'Optimism')"
    },
    "rpcUrls": {
      "type": "array",
      "items": { "type": "string" },
      "description": "Prioritized RPC URLs"
    },
    "ensRegistryAddress": {
      "type": ["string", "null"],
      "description": "ENS registry address on this chain"
    },
    "ccipGateway": {
      "type": ["string", "null"],
      "description": "CCIP-Read gateway URL"
    }
  },
  "required": ["chainId", "name", "rpcUrls"]
}
```

---

## Example Requests & Responses

### Resolve Name

**Request:**
```http
GET /api/v1/resolve/alice.eth?chainId=8453 HTTP/1.1
Host: api.ens-l2-toolkit.com
```

**Response:**
```json
{
  "name": "alice.eth",
  "owner": "0x1234567890123456789012345678901234567890",
  "resolver": "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd",
  "textRecords": {
    "description": "Alice's ENS name",
    "url": "https://alice.example.com",
    "com.twitter": "@alice"
  },
  "addrRecords": {
    "1": "0x1234567890123456789012345678901234567890",
    "8453": "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd"
  },
  "contentHash": null,
  "ttl": 3600,
  "lastUpdatedAt": 1699123456
}
```

### Batch Resolution

**Request:**
```http
POST /api/v1/resolve/batch HTTP/1.1
Host: api.ens-l2-toolkit.com
Content-Type: application/json

{
  "names": ["alice.eth", "bob.eth", "charlie.eth"],
  "chainId": 8453
}
```

**Response:**
```json
{
  "results": [
    {
      "name": "alice.eth",
      "owner": "0x1234...",
      "resolver": "0xabcd...",
      "textRecords": {},
      "addrRecords": { "8453": "0x1234..." }
    },
    {
      "name": "bob.eth",
      "owner": "0x5678...",
      "resolver": "0xef01...",
      "textRecords": {},
      "addrRecords": { "8453": "0x5678..." }
    }
  ],
  "errors": [
    {
      "name": "charlie.eth",
      "error": "Name not found"
    }
  ]
}
```

### Health Check

**Request:**
```http
GET /api/v1/health HTTP/1.1
Host: api.ens-l2-toolkit.com
```

**Response:**
```json
{
  "status": "healthy",
  "timestamp": 1699123456,
  "services": {
    "cache": "connected",
    "rpc": {
      "8453": "operational",
      "10": "operational"
    }
  }
}
```

---

## Rate Limiting

- **Read operations**: 100 requests/minute per IP
- **Batch operations**: 10 requests/minute per IP
- **Health/metrics**: No rate limit

Rate limit headers:
- `X-RateLimit-Limit`: Request limit per window
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: Unix timestamp when limit resets

---

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| 400 | Bad Request | Invalid request parameters |
| 404 | Not Found | Name or resource not found |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error |
| 503 | Service Unavailable | Service temporarily unavailable |

Error response format:
```json
{
  "error": "NameNotFound",
  "message": "ENS name 'example.eth' not found",
  "code": 404,
  "details": {
    "name": "example.eth",
    "chainId": 8453
  }
}
```

---

## Webhooks (Future / Stage 2)

Webhook endpoints for name change notifications:

- `POST /webhooks/register` - Register webhook URL
- `POST /webhooks/unregister` - Unregister webhook
- `GET /webhooks/list` - List registered webhooks

Webhook payload:
```json
{
  "event": "name.updated",
  "name": "alice.eth",
  "chainId": 8453,
  "timestamp": 1699123456,
  "changes": {
    "textRecords": {
      "url": {
        "old": "https://old.example.com",
        "new": "https://new.example.com"
      }
    }
  }
}
```

---

## Caching

- **Cache-Control**: Responses include `Cache-Control` headers
- **ETag**: Responses include ETags for conditional requests
- **Cache TTL**: Default 1 hour for name records, configurable

---

**Document Version**: 1.0  
**Last Updated**: [Date]  
**Format**: OpenAPI 3.0.3

