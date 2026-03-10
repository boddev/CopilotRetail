# /price-recommend

## Description
Generates pricing recommendations for a product or category based on demand elasticity, competitive position, margin targets, and inventory levels.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| sku | string | No | Specific SKU for pricing recommendation |
| category | string | No | Category-level pricing recommendations |
| objective | string | No | Pricing objective: maximize_revenue, maximize_margin, clear_inventory, match_competition (default: maximize_margin) |
| constraints | string | No | Constraints: min_margin, max_price, price_ending (e.g., "min_margin=40,price_ending=.99") |

## Example Usage
```
/price-recommend sku="NKE-AM90-BLK-10" objective="maximize_margin"
/price-recommend category="Clearance" objective="clear_inventory" constraints="min_margin=20"
/price-recommend sku="NKE-AM90-BLK-10" objective="match_competition"
```

## Expected Output
Pricing recommendation showing: current price, recommended price, expected volume change, projected revenue impact, projected margin impact, confidence level, key factors driving the recommendation, and comparison to competitor prices.
