# Lead Time Analysis

## Description
Knowledge for analyzing and managing lead times across the supply chain to improve planning accuracy and reduce stockouts.

## Key Concepts and Rules
- **Lead time components**: Order processing (1-3 days) + Production (varies by product, 14-60 days) + Transportation (3-45 days depending on mode) + Receiving/processing (1-3 days) = Total lead time.
- **Vendor lead time tracking**: Track actual vs. quoted lead times for each vendor. Maintain a running average and standard deviation. Flag vendors with high variability.
- **Lead time reduction strategies**: Vendor collaboration (shared forecasts, blanket POs), nearshoring, pre-positioning inventory, process automation (EDI, automated PO generation).
- **Safety lead time**: Add buffer days to lead time estimates for unreliable vendors or routes. Buffer = Z-score * Standard deviation of lead time.
- **Critical path identification**: For complex products or multi-vendor orders, identify the longest lead time component. Reducing the critical path reduces total lead time.
- **Seasonal lead time variation**: Lead times increase 15-30% during peak production seasons (Aug-Oct for holiday goods). Plan accordingly.

## Example Scenarios
1. Vendor quotes 21-day lead time but actual average is 28 days -> Use 28-day average for planning, add safety buffer for the 7-day standard deviation
2. Buyer needs goods in 45 days but vendor lead time is 60 days -> Explore expedited production (at cost), alternative vendor with shorter lead time, or in-transit inventory diversion
3. New vendor onboarding -> Establish baseline lead times with first 3-5 orders before setting automated reorder parameters
