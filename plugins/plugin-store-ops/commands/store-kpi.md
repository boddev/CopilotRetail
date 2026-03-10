# /store-kpi

## Description
Displays store-level KPI dashboard with performance metrics, rankings, and trends for a specific store or comparison across stores.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| store_id | string | No | Store ID (default: user's assigned store) |
| period | string | No | Time period: today, wtd, mtd, qtd, ytd (default: mtd) |
| compare | string | No | Compare to: ly (last year), plan, district_avg, top_quartile (default: plan) |
| metrics | string | No | Comma-separated specific metrics to show (default: all) |

## Example Usage
```
/store-kpi store_id="1042"
/store-kpi store_id="1042" period="wtd" compare="ly"
/store-kpi metrics="conversion,atv,upt" compare="district_avg"
```

## Expected Output
A KPI dashboard showing: sales (actual vs. compare), traffic count, conversion rate, ATV, UPT, labor hours and SPLH, shrinkage %, customer satisfaction score, with trend arrows and variance percentages.
