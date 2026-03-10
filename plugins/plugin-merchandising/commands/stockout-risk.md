# /stockout-risk

## Description
Identifies products at risk of stocking out based on current velocity, remaining inventory, and inbound shipment schedules.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| category | string | No | Filter by product category |
| location | string | No | Specific store or warehouse (default: all) |
| threshold_days | integer | No | Alert threshold in days of supply remaining (default: 7) |
| top_n | integer | No | Number of at-risk items to return (default: 20) |

## Example Usage
```
/stockout-risk threshold_days=3
/stockout-risk category="Basics" location="store-1042" threshold_days=5
```

## Expected Output
A ranked list of at-risk SKUs showing: SKU, product name, location, on-hand quantity, daily run rate, estimated days to stockout, inbound shipment ETA (if any), and recommended action (expedite, transfer, substitute).
