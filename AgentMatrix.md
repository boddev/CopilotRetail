# Agent Communication Matrix

> 100% M365 Copilot native — all agents are declarative, no backend code required.

## Orchestrator Agent (Tier 3)

| Agent | Capabilities | MCP Data Sources | Agent Dependencies |
|---|---|---|---|
| **Retail Primary** | WebSearch, CodeInterpreter, OneDrive/SP, GraphConnectors, GraphicArt, People, Email | *none (routes via worker agents)* | Compliance, Merchandising, Store Ops, Customer Engagement, Supply Chain, Pricing & Analytics, Workforce |

## Skill Agents (Tier 2)

| Agent | Capabilities | MCP Data Sources | Agent Dependencies |
|---|---|---|---|
| **Merchandising** | WebSearch, CodeInterpreter, OneDrive/SP, GraphConnectors | ERP & POS, Product Catalog, WMS & OMS | *none* |
| **Store Ops** | WebSearch, CodeInterpreter, OneDrive/SP, GraphConnectors, People, Email | ERP & POS, Workforce Data | *none* |
| **Customer Engagement** | WebSearch, CodeInterpreter, OneDrive/SP, GraphConnectors | CRM & Loyalty, Product Catalog, Commerce, External Data | *none* |
| **Supply Chain** | WebSearch, CodeInterpreter, OneDrive/SP, GraphConnectors | WMS & OMS, ERP & POS, External Data | *none* |
| **Pricing & Analytics** | WebSearch, CodeInterpreter, OneDrive/SP, GraphConnectors | ERP & POS, Market Intel, Commerce | *none* |
| **Workforce** | WebSearch, CodeInterpreter, OneDrive/SP, GraphConnectors, People, Email | Workforce Data, ERP & POS | *none* |

## Utility Agent (Tier 1)

| Agent | Capabilities | MCP Data Sources | Agent Dependencies |
|---|---|---|---|
| **Compliance Guardrail** | WebSearch (fda.gov, ftc.gov, osha.gov), OneDrive/SP, GraphConnectors | *none* | *none* |

## MCP Data Connector Agents (Tier 0)

| MCP Connector | Auth | Functions | Used By |
|---|---|---|---|
| **D365 ERP & POS** | OAuth | get_sales_data, get_transaction_history, get_financial_summary, get_store_performance, get_product_sales | Merchandising, Store Ops, Supply Chain, Pricing & Analytics, Workforce |
| **D365 Product Catalog** | OAuth | search_products, get_product_details, get_product_attributes, get_similar_products, get_category_hierarchy | Merchandising, Customer Engagement |
| **D365 CRM & Loyalty** | OAuth | get_customer_profile, get_loyalty_status, get_purchase_history, get_customer_segments, get_campaign_performance | Customer Engagement |
| **D365 WMS & OMS** | OAuth | get_inventory_levels, get_order_status, get_fulfillment_status, get_shipment_tracking, get_backorder_list | Merchandising, Supply Chain |
| **Market Intelligence** | API Key | get_competitor_prices, get_market_trends, get_weather_forecast, get_local_events, get_industry_benchmarks | Pricing & Analytics |
| **D365 Workforce** | OAuth | get_schedule, get_labor_hours, get_employee_skills, get_shift_coverage, get_labor_cost_forecast | Store Ops, Workforce |
| **E-Commerce Platform** | OAuth | get_online_orders, get_cart_abandonment, get_conversion_rates, get_digital_shelf, get_promotional_performance | Customer Engagement, Pricing & Analytics |
| **External Data** | API Key | get_trade_area_demographics, get_foot_traffic, get_economic_indicators, get_social_sentiment, get_competitive_landscape | Customer Engagement, Supply Chain |

## Agent Routing

```
                            Teams User
                                │
                                ▼
                ┌───────────────────────────────┐
                │     Retail Primary Agent       │
                │     (Declarative Orchestrator) │
                │                               │
                │  Routes by domain → worker    │
                │  agents handle data retrieval  │
                └──┬──┬──┬──┬──┬──┬──┬─────────┘
                   │  │  │  │  │  │  │
    ┌──────────────┘  │  │  │  │  │  └──────────────┐
    ▼            ┌────┘  │  │  │  └────┐            ▼
Compliance   ┌───┘       │  │  └───┐   └───┐   Workforce
Guardrail    ▼           ▼  ▼      ▼       ▼
         Merchandising  Store  Supply  Customer  Pricing &
                        Ops    Chain   Engagement Analytics
              │          │      │        │         │
              ▼          ▼      ▼        ▼         ▼
         ┌─────────────────────────────────────────────┐
         │          MCP Data Connector Agents           │
         │  (RemoteMCPServer → D365, Market, External) │
         └─────────────────────────────────────────────┘
```

All communication flows top-down through the tiered architecture:
- **Tier 3** orchestrator routes to **Tier 2** skill agents via `worker_agents`
- **Tier 2** skill agents retrieve data from **Tier 0** MCP connectors via `worker_agents`
- **Tier 1** compliance agent is invoked cross-cutting for policy checks
- No direct agent-to-agent calls outside the dependency graph

## Role-Based Access

| Role | Accessible Agents |
|---|---|
| **District Manager** | All agents |
| **Store Manager** | Store Ops, Workforce, Merchandising, Pricing, Supply Chain, Customer Engagement |
| **HQ / Buyer** | Merchandising, Supply Chain, Pricing & Analytics |
| **Merchandiser** | Merchandising, Pricing & Analytics, Supply Chain |
| **Store Associate** | Store Ops, Customer Engagement |

## Data Source Priority

All agents follow this priority order:
1. **MCP data connector worker agents** — ALWAYS try these first
2. **SharePoint & Graph Connectors** — Enterprise grounded content
3. **WebSearch fallback** — LAST RESORT only, after grounded sources have been tried

## WebSearch Grounded Sites

| Agent | Allowed Sites |
|---|---|
| **Retail Primary** | nrf.com, retaildive.com, chainstoreage.com, retailwire.com |
| **Compliance Guardrail** | fda.gov, ftc.gov, osha.gov |
| **All Skill Agents** | *(unscoped — general retail and industry sites)* |

## Cross-Domain Query Example

A query like *"Prepare for Black Friday"* triggers concurrent dispatch to multiple agents:

| Agent | MCP Sources Used | Contribution |
|---|---|---|
| **Merchandising** | ERP & POS, Product Catalog, WMS & OMS | Seasonal assortment recommendations |
| **Pricing & Analytics** | ERP & POS, Market Intel, Commerce | Promotional pricing strategy |
| **Workforce** | Workforce Data, ERP & POS | Labor needs forecast for peak period |
| **Supply Chain** | WMS & OMS, ERP & POS, External Data | Inventory levels and rebalancing needs |

The Retail Primary Agent synthesizes all specialist responses into a single unified answer.
