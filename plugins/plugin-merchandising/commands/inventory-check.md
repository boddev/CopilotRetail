# /inventory-check

## Description
Checks real-time inventory levels for a product across one or more locations. Returns on-hand, in-transit, reserved, and available-to-sell quantities.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| sku | string | Yes | Product SKU or UPC to check |
| location | string | No | Store ID, warehouse ID, or "all" (default: user's assigned store) |
| include_transit | boolean | No | Include in-transit inventory (default: true) |

## Example Usage
```
/inventory-check sku="NKE-AM90-BLK-10"
/inventory-check sku="NKE-AM90-BLK-10" location="all"
/inventory-check sku="NKE-AM90-BLK-10" location="DC-EAST" include_transit=true
```

## Expected Output
A table showing: Location, On-Hand, Reserved, In-Transit, Available-to-Sell, Last Updated timestamp. If location is "all", returns a summary row plus per-location breakdown.
