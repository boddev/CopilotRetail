# ABC Analysis

## Description
Framework for classifying products by their contribution to sales and profit, enabling differentiated management strategies.

## Key Concepts and Rules
- **Classification criteria**: Rank products by revenue contribution (or margin contribution). A items: top 20% of SKUs generating ~80% of revenue. B items: next 30% generating ~15%. C items: bottom 50% generating ~5%.
- **Service level targets**: A items: 98% in-stock rate. B items: 95%. C items: 90%. Adjust safety stock accordingly.
- **Review frequency**: A items: weekly review. B items: bi-weekly. C items: monthly.
- **Dual-axis classification**: Cross-reference revenue rank with margin rank for a 9-box matrix (AA, AB, AC, BA, BB, BC, CA, CB, CC). Prioritize AA items, scrutinize CA items (high volume, low margin).
- **Reclassification cadence**: Re-run ABC analysis quarterly. Items can shift classes due to seasonality, trends, or lifecycle stage.
- **Long-tail management**: C items may still be strategically important (assortment completeness, customer loyalty). Do not auto-delete without business review.

## Example Scenarios
1. Quarterly review: 15 SKUs reclassified from A to B -> Investigate if trend-driven decline or data anomaly
2. C-item analysis reveals 200 SKUs with zero sales in 90 days -> Recommend clearance for non-strategic items, review for potential delisting
3. New product launch -> Initially classify as B until 8 weeks of sales data are available for accurate classification
