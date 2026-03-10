# /price-check

## Description
Retrieves the current pricing information for a product including regular price, current selling price, any active promotions, and price history.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| sku | string | Yes | Product SKU or UPC |
| location | string | No | Store ID for location-specific pricing (default: base price) |
| include_history | boolean | No | Show price change history (default: false) |
| include_competitors | boolean | No | Include competitor pricing comparison (default: false) |

## Example Usage
```
/price-check sku="NKE-AM90-BLK-10"
/price-check sku="NKE-AM90-BLK-10" include_competitors=true include_history=true
/price-check sku="NKE-AM90-BLK-10" location="store-1042"
```

## Expected Output
Pricing card showing: regular/ticket price, current selling price, active promotion (if any) with start/end dates, cost (if user has permission), margin %, price per unit (if applicable), competitor prices (if requested), and price history timeline (if requested).
