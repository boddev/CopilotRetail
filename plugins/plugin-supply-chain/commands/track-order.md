# /track-order

## Description
Tracks the status of purchase orders, transfer orders, or customer orders through the supply chain. Shows current location, status, and estimated arrival.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| order_id | string | No | Specific order ID (PO, TO, or customer order) |
| po_number | string | No | Purchase order number for vendor orders |
| vendor | string | No | Filter by vendor name to see all open POs |
| status | string | No | Filter by status: open, in_transit, delayed, delivered (default: all) |

## Example Usage
```
/track-order order_id="PO-2026-4521"
/track-order vendor="Nike" status="in_transit"
/track-order status="delayed"
```

## Expected Output
Order details showing: order ID, vendor, order date, ship date, carrier and tracking number, current location/status, estimated delivery date, items and quantities (ordered vs. shipped vs. received), and any delay alerts with reasons.
