# /sales-dashboard

## Description
Displays a comprehensive sales dashboard with key revenue metrics, trends, and performance indicators across the business.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| scope | string | No | Scope: store, district, region, company (default: company) |
| store_id | string | No | Store ID when scope is "store" |
| period | string | No | Time period: today, wtd, mtd, qtd, ytd (default: mtd) |
| breakdown | string | No | Breakdown dimension: category, brand, channel, daypart (default: category) |

## Example Usage
```
/sales-dashboard
/sales-dashboard scope="store" store_id="1042" period="wtd"
/sales-dashboard breakdown="channel" period="qtd"
```

## Expected Output
Sales dashboard showing: total net sales, comp sales %, sales vs. plan ($ and %), ATV, UPT, transactions, traffic and conversion, top and bottom categories/brands, sales by channel, hourly/daily trend chart, and comparison to LY with variance.
