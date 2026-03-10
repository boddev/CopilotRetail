# Demand Forecasting

## Description
Principles and methods for forecasting product demand, incorporating seasonality, trends, promotions, and external factors.

## Key Concepts and Rules
- **Baseline forecast**: Start with trailing 8-week average sales velocity, adjusted for seasonality index from prior year
- **Promotional lift**: When a promotion is planned, apply category-specific lift factors (typical range: 1.5x-4x for apparel, 2x-6x for electronics)
- **New product forecasting**: Use analog product performance for items with no history. Match by category, price point, and brand tier.
- **Cannibalization**: Account for demand transfer when new items launch in the same category. Typical cannibalization: 15-30% of analog product sales.
- **External factors**: Weather (extreme temperatures shift demand in outerwear, beverages), local events, competitor actions
- **Forecast accuracy tracking**: Measure MAPE (Mean Absolute Percentage Error). Target: < 25% at SKU-store level, < 15% at category-region level.

## Example Scenarios
1. Forecasting for Back-to-School -> Apply seasonality index from LY, adjust for trend, layer in planned promotions
2. New sneaker launch with no history -> Use prior year's equivalent launch as analog, adjust for brand momentum
3. Weather forecast shows unseasonable cold snap -> Boost outerwear forecast, reduce summer category forecast for affected regions
