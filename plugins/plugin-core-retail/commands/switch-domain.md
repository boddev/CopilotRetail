# /switch-domain

## Description
Switches the active domain context for the current session. This changes which specialist agent handles subsequent queries and which MCP servers are prioritized for data retrieval.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| domain | string | Yes | Target domain: merchandising, store-ops, customer, supply-chain, pricing, workforce |
| preserve_context | boolean | No | Carry conversation context to the new domain (default: true) |

## Example Usage
```
/switch-domain domain="merchandising"
/switch-domain domain="customer" preserve_context=false
```

## Expected Output
Confirmation message indicating the active domain has changed, the specialist agent now handling queries, and any context that was carried over or reset.
