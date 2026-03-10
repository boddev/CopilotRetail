# /journey-view

## Description
Visualizes a customer's journey across all touchpoints, showing interactions, purchases, service contacts, and engagement patterns over time.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| customer_id | string | Yes | Customer ID |
| period | string | No | Time window: 30d, 90d, 6m, 1y, all (default: 90d) |
| channel_filter | string | No | Filter by channel: store, online, app, email, all (default: all) |

## Example Usage
```
/journey-view customer_id="CUST-98765"
/journey-view customer_id="CUST-98765" period="1y" channel_filter="store"
```

## Expected Output
A chronological timeline of customer interactions: store visits, online sessions, purchases, returns, service contacts, loyalty events, email engagement, and app activity. Each event includes channel, date, and key details. Summary includes total touchpoints, preferred channel, and engagement trend.
