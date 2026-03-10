# CopilotRetail Architecture Overview

This document provides a brief architecture overview. For the full solution plan, see [CopilotRetail.md](../CopilotRetail.md).

## System Architecture

CopilotRetail is a multi-agent retail copilot built on the Microsoft 365 Agents Toolkit. It uses a **Magentic orchestration pattern** where a central orchestrator dispatches user requests to domain-specialist agents, which in turn call MCP (Model Context Protocol) servers for data access.

```
User (Teams / M365) -> Orchestrator Agent -> Domain Agents -> MCP Servers -> Dynamics 365
```

## Components

### Agents (7 total)

| Agent | Type | Purpose |
|-------|------|---------|
| Orchestrator | Custom Engine | Intent classification, routing, response synthesis |
| Merchandising & Inventory | Declarative | Inventory management, demand forecasting |
| Store Operations | Declarative | Policy, compliance, task management |
| Customer Engagement | Custom Engine | Personalization, loyalty, recommendations |
| Supply Chain | Declarative | Order tracking, vendor management |
| Pricing & Analytics | Custom Engine | Dynamic pricing, competitive analysis |
| Workforce Management | Declarative | Scheduling, labor optimization |

Custom Engine Agents (orchestrator, customer-engagement, pricing-analytics) are deployed as Azure App Service web apps. Declarative Agents use the Copilot built-in orchestrator.

### MCP Servers (9 total)

Each MCP server maps to a retail business domain and abstracts over Dynamics 365 backends:

- `mcp-erp-pos` — ERP + POS data (sales, financials)
- `mcp-product-catalog` — Product info, categories, attributes
- `mcp-crm-loyalty` — Customer profiles, loyalty, segments
- `mcp-wms-oms` — Warehouse inventory, order fulfillment
- `mcp-market-intel` — Competitor pricing, market trends
- `mcp-workforce` — Employee scheduling, labor data
- `mcp-m365-graph` — Microsoft 365 services (Graph API)
- `mcp-commerce` — E-commerce platform data
- `mcp-external-data` — Third-party data (demographics, traffic)

MCP servers are deployed as Azure Container Apps with internal-only ingress.

### Shared Packages

- `@copilot-retail/shared-types` — TypeScript type definitions (Product, Store, Customer, Order, etc.)
- `@copilot-retail/shared-utils` — KPI calculators, formatters, helper functions

## Infrastructure

- **App Service Plan** — Hosts Custom Engine Agent web apps with staging slots
- **Container Apps Environment** — Hosts MCP server containers with HTTP auto-scaling
- **Key Vault** — Stores Dynamics 365 credentials, API keys, connection strings
- **Application Insights + Log Analytics** — Observability across all agents and MCP servers

All infrastructure is defined in Azure Bicep templates under `infra/bicep/`.

## Orchestration Patterns

- **Magentic (primary):** Orchestrator dynamically routes to one or more specialist agents. Supports concurrent dispatch for cross-domain queries (e.g., "Prepare for Black Friday" triggers Inventory + Pricing + Workforce agents simultaneously).
- **Handoff (secondary):** For deep multi-turn conversations within a single domain, the orchestrator hands off the session to the specialist agent.

## Role-Based Adaptation

The orchestrator adapts its behavior based on the authenticated user's role:

- **Store Manager:** Prioritizes Store Ops, Workforce, and Merchandising agents
- **HQ / Buyer:** Prioritizes Pricing, Merchandising, Supply Chain, and Customer Engagement agents

## Monorepo Structure

The project uses npm workspaces with Turborepo for build orchestration. See the project root `package.json` for workspace configuration and `CopilotRetail.md` for the full directory tree.
