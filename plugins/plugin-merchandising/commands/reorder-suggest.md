# /reorder-suggest

## Description
Generates reorder recommendations based on current inventory levels, demand forecasts, lead times, and safety stock requirements.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| sku | string | No | Specific SKU for reorder recommendation |
| category | string | No | Category-level reorder suggestions |
| location | string | No | Store or warehouse (default: all) |
| urgency | string | No | Filter by urgency: critical, high, medium, low (default: all) |

## Example Usage
```
/reorder-suggest category="Athletic Footwear" urgency="critical"
/reorder-suggest sku="NKE-AM90-BLK-10" location="DC-EAST"
```

## Expected Output
A prioritized list of reorder recommendations showing: SKU, current stock, days of supply remaining, suggested order quantity, preferred vendor, estimated lead time, and urgency level. Includes total estimated cost.
