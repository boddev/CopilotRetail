# /retail-kpi

## Description
Displays a retail KPI dashboard with key performance indicators across domains. Pulls data from ERP/POS systems and presents a consolidated view of business health.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| scope | string | No | Scope of KPIs: store, district, region, company (default: company) |
| store_id | string | No | Specific store ID when scope is "store" |
| period | string | No | Time period: today, wtd, mtd, qtd, ytd (default: mtd) |
| category | string | No | KPI category filter: sales, inventory, labor, customer (default: all) |

## Example Usage
```
/retail-kpi
/retail-kpi scope="store" store_id="1042" period="wtd"
/retail-kpi category="sales" period="qtd"
```

## Expected Output
A dashboard view showing KPIs with current values, targets, variance, and trend indicators. Includes metrics like sales revenue, comp sales %, traffic, conversion rate, ATV, UPT, sell-through %, shrinkage %, labor-to-sales ratio, and NPS.
