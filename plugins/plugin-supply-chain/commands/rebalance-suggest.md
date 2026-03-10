# /rebalance-suggest

## Description
Recommends inventory transfers between locations to optimize stock distribution across the network based on demand patterns and current stock positions.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| category | string | No | Product category to rebalance |
| sku | string | No | Specific SKU to rebalance |
| source | string | No | Limit source locations (DC or store ID) |
| destination | string | No | Limit destination locations |
| min_savings | number | No | Minimum projected revenue recovery to recommend a transfer (default: 500) |

## Example Usage
```
/rebalance-suggest category="Athletic Footwear"
/rebalance-suggest sku="NKE-AM90-BLK-10" destination="store-1042"
/rebalance-suggest category="Outerwear" min_savings=1000
```

## Expected Output
A list of recommended transfers showing: SKU, source location (with excess quantity), destination location (with deficit), suggested transfer quantity, estimated shipping cost, projected revenue recovery, and net benefit. Sorted by highest net benefit first.
