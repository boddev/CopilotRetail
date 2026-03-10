# Inventory Analysis

## Description
Domain knowledge for analyzing inventory health, identifying imbalances, and providing actionable insights on stock levels across the network.

## Key Concepts and Rules
- **Healthy weeks of supply**: Varies by category. Fast fashion: 4-6 weeks. Basics/replenishment: 8-12 weeks. Seasonal: align to selling window.
- **Overstock identification**: Flag items with WOS > 2x target as overstock. Consider markdowns or transfers.
- **Understock identification**: Flag items with WOS < 50% of target. Check if reorder is in pipeline.
- **Size curve analysis**: Compare on-hand size distribution to sales size curve. Identify broken sizes that reduce sellability.
- **Aging inventory**: Track inventory age. Items beyond 90 days in-store should be flagged for markdown consideration.
- **Network balancing**: Compare inventory distribution across stores against sales distribution. Identify transfer opportunities.

## Example Scenarios
1. Store has 200 units of a style but 180 are size XS/XL -> Flag broken size curve, suggest transfer to stores with demand for those sizes
2. Category WOS is 14 weeks but target is 8 -> Recommend markdown strategy or reduced future buys
3. New store opening -> Suggest initial allocation based on similar store cluster performance profiles
