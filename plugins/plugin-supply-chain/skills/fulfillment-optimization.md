# Fulfillment Optimization

## Description
Knowledge for optimizing order fulfillment across channels, balancing speed, cost, and customer experience.

## Key Concepts and Rules
- **Fulfillment source selection**: Choose optimal fulfillment node based on: proximity to customer, inventory availability, fulfillment cost, current capacity/backlog, and SLA requirements.
- **Ship-from-store**: Enables stores as fulfillment nodes. Only eligible for stores with > 2 units of an item (reserve 1 for walk-in customers). Cap at 20% of store labor hours.
- **BOPIS (Buy Online Pick Up In Store)**: Target 2-hour ready time. Prioritize pick tasks during low-traffic dayparts. Dedicated staging area required.
- **Split shipment rules**: Avoid splitting orders when possible (hurts customer experience and increases shipping cost). Split only when the alternative is a significant delay (> 3 days).
- **Last-mile optimization**: Consolidate orders going to the same zone. Use zone-based carrier selection (regional carriers for short distances, national for long).
- **Returns processing**: Process returns within 48 hours of receipt. Fast-track high-value items and items with high resale potential to get back on the selling floor.

## Example Scenarios
1. Online order for 3 items: 2 available at nearest DC, 1 only at store -> Fulfill 2 from DC, 1 from store, but evaluate if waiting 1 day for DC restock would avoid the split
2. Black Friday surge: DC at 95% capacity -> Activate ship-from-store for eligible orders to distribute fulfillment load
3. Customer 20 miles from a store with the item in stock -> Recommend BOPIS over shipping to reduce cost and speed up delivery
