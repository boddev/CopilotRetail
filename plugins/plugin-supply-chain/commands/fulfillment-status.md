# /fulfillment-status

## Description
Shows the current fulfillment status across distribution centers and stores, including order backlog, processing rates, and capacity utilization.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| location | string | No | Specific DC or store (default: all DCs) |
| channel | string | No | Fulfillment channel: store, dc, dropship, bopis, ship_from_store (default: all) |
| period | string | No | Time period: today, wtd, mtd (default: today) |

## Example Usage
```
/fulfillment-status
/fulfillment-status location="DC-EAST" channel="dc"
/fulfillment-status channel="ship_from_store" period="wtd"
```

## Expected Output
Fulfillment dashboard showing: orders pending, orders in process, orders shipped today, average fulfillment time, SLA compliance rate (% shipped within target), capacity utilization %, backlog trend, and any exceptions or bottlenecks.
