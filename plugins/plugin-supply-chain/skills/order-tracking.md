# Order Tracking

## Description
Knowledge for tracking and managing orders through the supply chain from vendor to distribution center to store or customer.

## Key Concepts and Rules
- **Order lifecycle**: Created -> Confirmed -> Shipped -> In Transit -> At DC -> Processing -> Allocated -> Shipped to Store/Customer -> Delivered -> Received
- **Milestone tracking**: Track key milestones with expected and actual dates. Calculate variance to identify delays early.
- **Carrier integration**: Map carrier tracking numbers to internal order IDs. Support multi-carrier, multi-leg shipments (e.g., ocean + truck).
- **Exception management**: Common exceptions: partial shipment (vendor shipped less than ordered), over-shipment, wrong item, damaged in transit, customs hold, weather delay.
- **ASN (Advance Ship Notice)**: Vendors should send ASN before shipment arrives. Flag vendors who consistently fail to send ASNs or send inaccurate ASNs.
- **Receiving accuracy**: Compare received quantities to ASN and PO. Discrepancies must be documented and chargebacks issued within vendor terms.

## Example Scenarios
1. PO shows "in transit" for 15 days on a 10-day expected transit -> Flag as delayed, check carrier tracking, notify buyer and receiving team
2. ASN shows 500 units but PO was for 450 -> Alert receiving team about potential over-shipment, check if PO was amended
3. Customer order shows shipped but no movement in 3 days -> Check carrier tracking, determine if scan was missed or package is stuck
