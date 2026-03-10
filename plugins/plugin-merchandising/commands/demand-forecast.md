# /demand-forecast

## Description
Generates a demand forecast for a product or category over a specified time horizon. Uses historical sales data, seasonality, and trend analysis.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| sku | string | No | Specific SKU to forecast (mutually exclusive with category) |
| category | string | No | Product category to forecast (mutually exclusive with sku) |
| horizon | string | No | Forecast horizon: 1w, 2w, 4w, 8w, 13w, 26w (default: 4w) |
| location | string | No | Store/region to forecast for (default: all locations) |
| confidence | boolean | No | Show confidence intervals (default: false) |

## Example Usage
```
/demand-forecast sku="NKE-AM90-BLK-10" horizon="4w"
/demand-forecast category="Running Shoes" horizon="13w" confidence=true
```

## Expected Output
A forecast table with weekly projected units and revenue, trend direction, seasonality factor, and optional confidence intervals (80% and 95%). Includes comparison to same period last year.
