# Reorder Logic

## Description
Business rules and algorithms for determining when and how much to reorder, balancing service levels against inventory costs.

## Key Concepts and Rules
- **Reorder point formula**: Reorder Point = (Average daily sales * Lead time in days) + Safety stock
- **Safety stock calculation**: Safety stock = Z-score * Standard deviation of demand * Square root of lead time. Use Z=1.65 for 95% service level, Z=2.33 for 99%.
- **Economic order quantity (EOQ)**: Balance ordering costs against holding costs. EOQ = sqrt(2 * Annual demand * Order cost / Holding cost per unit per year)
- **Minimum order quantities (MOQ)**: Respect vendor MOQs. If EOQ < MOQ, order MOQ but adjust reorder timing.
- **Lead time variability**: Add buffer for vendors with inconsistent lead times. Track vendor lead time performance and adjust safety stock accordingly.
- **Seasonal adjustments**: Increase safety stock 4-6 weeks before peak selling periods. Reduce safety stock during off-season to minimize markdowns.
- **Auto-replenishment eligibility**: Only basics and never-out-of-stock items qualify. Fashion and seasonal items require manual buy decisions.

## Example Scenarios
1. Basic white t-shirt: auto-replenishment with standard reorder point and EOQ calculation
2. Seasonal swimwear: one-time seasonal buy based on demand forecast, no auto-replenishment
3. Vendor with 21-day lead time but high variability (std dev 5 days) -> Increase safety stock to compensate
