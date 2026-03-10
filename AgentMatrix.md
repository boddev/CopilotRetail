# Agent Communication Matrix

## Orchestrator Agent (Tier 3)

| Agent | Type | Plugin | MCP Servers | Agent Dependencies |
|---|---|---|---|---|
| **CopilotRetail Orchestrator** | Custom Engine | plugin-core-retail | mcp-erp-pos, mcp-m365-graph | Merchandising, Store Ops, Supply Chain, Workforce, Customer Engagement, Pricing & Analytics |

## Specialist Agents (Tier 2)

| Agent | Type | Plugin | MCP Servers | Agent Dependencies |
|---|---|---|---|---|
| **Merchandising & Inventory** | Declarative | plugin-merchandising | mcp-erp-pos, mcp-product-catalog, mcp-wms-oms | *none* |
| **Store Operations** | Declarative | plugin-store-ops | mcp-erp-pos, mcp-m365-graph, mcp-workforce | *none* |
| **Supply Chain** | Declarative | plugin-supply-chain | mcp-wms-oms, mcp-erp-pos, mcp-external-data | *none* |
| **Workforce Management** | Declarative | plugin-workforce | mcp-workforce, mcp-m365-graph | *none* |
| **Customer Engagement** | Custom Engine | plugin-customer | mcp-crm-loyalty, mcp-product-catalog, mcp-commerce, mcp-external-data | *none* |
| **Pricing & Analytics** | Custom Engine | plugin-pricing | mcp-erp-pos, mcp-market-intel, mcp-commerce | *none* |

## Agent Routing

```
                        Teams User
                            │
                            ▼
              ┌─────────────────────────────┐
              │  CopilotRetail Orchestrator  │
              │  (Custom Engine Agent)       │
              │                             │
              │  classifyIntent() →          │
              │  dispatchToAgents() →        │
              │  composeResponse()           │
              └──┬────┬────┬────┬────┬────┬─┘
                 │    │    │    │    │    │
     ┌───────────┘    │    │    │    │    └───────────┐
     ▼           ┌────┘    │    │    └────┐           ▼
Merchandising    ▼         ▼    ▼         ▼    Pricing &
& Inventory  Store Ops  Supply  Workforce  Customer  Analytics
                         Chain            Engagement
```

All inter-agent communication flows through the Orchestrator. No direct agent-to-agent calls. The Orchestrator dispatches to multiple specialists concurrently for cross-domain queries.

## Role-Based Access

| Role | Accessible Agents |
|---|---|
| **District Manager** | All agents |
| **Store Manager** | Store Ops, Workforce, Merchandising, Pricing, Supply Chain, Customer Engagement |
| **HQ / Buyer** | Merchandising, Supply Chain, Pricing & Analytics |
| **Merchandiser** | Merchandising, Pricing & Analytics, Supply Chain |
| **Store Associate** | Store Ops, Customer Engagement |

## MCP Servers (Tier 0)

| MCP Server | Purpose | Used By |
|---|---|---|
| **mcp-erp-pos** | ERP + POS data (sales, financials, store performance) | Orchestrator, Merchandising, Store Ops, Supply Chain, Pricing & Analytics |
| **mcp-product-catalog** | Product info, attributes, categories | Merchandising, Customer Engagement |
| **mcp-crm-loyalty** | Customer profiles, interaction history, loyalty data | Customer Engagement |
| **mcp-wms-oms** | Warehouse inventory, order lifecycle, fulfillment | Merchandising, Supply Chain |
| **mcp-market-intel** | Competitor pricing, market trends, benchmarks | Pricing & Analytics |
| **mcp-workforce** | Employee scheduling, labor data, skills, training | Workforce, Store Ops |
| **mcp-m365-graph** | Microsoft 365 services (Graph API, SharePoint, Teams) | Orchestrator, Store Ops, Workforce |
| **mcp-commerce** | E-commerce platform data (online orders, analytics) | Customer Engagement, Pricing & Analytics |
| **mcp-external-data** | Third-party data (demographics, foot traffic, economic) | Customer Engagement, Supply Chain |

## Plugin Inventory

| Plugin | Commands | Skills | Used By |
|---|---|---|---|
| **plugin-core-retail** | 5 | 7 | Orchestrator |
| **plugin-merchandising** | 6 | 8 | Merchandising & Inventory |
| **plugin-store-ops** | 6 | 7 | Store Operations |
| **plugin-supply-chain** | 5 | 6 | Supply Chain |
| **plugin-workforce** | 5 | 6 | Workforce Management |
| **plugin-customer** | 7 | 9 | Customer Engagement |
| **plugin-pricing** | 6 | 7 | Pricing & Analytics |
| **Total** | **40** | **50** | — |

## Cross-Domain Query Example

A query like *"Prepare for Black Friday"* triggers concurrent dispatch to multiple agents:

| Agent | Contribution |
|---|---|
| **Merchandising** | Seasonal assortment recommendations |
| **Pricing & Analytics** | Promotional pricing strategy |
| **Workforce** | Labor needs forecast for peak period |
| **Supply Chain** | Inventory levels and rebalancing needs |

The Orchestrator synthesizes all specialist responses into a single unified answer.
