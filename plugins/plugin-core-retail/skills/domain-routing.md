# Domain Routing

## Description
Rules and logic for routing classified intents to the appropriate specialist agent. Manages agent handoffs, context transfer, and multi-agent coordination.

## Key Concepts and Rules
- **Routing table**: Each domain maps to a specialist plugin (merchandising, store-ops, customer, supply-chain, pricing, workforce)
- **Priority routing**: When multiple domains are relevant, route to the one with highest confidence first, then chain to secondary domains
- **Context handoff**: When routing to a new domain, pass the conversation summary, active entities (store IDs, SKUs, customer IDs), and the original user query
- **Circular routing prevention**: Track routing history to avoid ping-pong between agents. If a query has been routed more than twice, escalate to core-retail for synthesis
- **Role-based routing**: Some routes are restricted by user role. A store associate cannot access HQ-level pricing commands.

## Example Scenarios
1. Store manager asks about staffing -> route to workforce plugin with store context
2. Buyer asks about vendor performance and inventory -> route to supply-chain first, then merchandising for inventory data
3. Customer service rep asks about a customer complaint -> route to customer plugin, with store-ops as secondary for policy lookup
