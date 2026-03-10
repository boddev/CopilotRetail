# /daily-ops

## Description
Generates the daily operations briefing for a store, including sales targets, staffing, scheduled tasks, deliveries, and any alerts requiring attention.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| store_id | string | No | Store ID (default: user's assigned store) |
| date | string | No | Date for the briefing in YYYY-MM-DD format (default: today) |
| section | string | No | Specific section: sales, staffing, tasks, deliveries, alerts (default: all) |

## Example Usage
```
/daily-ops
/daily-ops store_id="1042" date="2026-03-06"
/daily-ops section="staffing"
```

## Expected Output
A daily briefing containing: yesterday's sales recap vs. plan, today's sales target, staffing schedule with coverage gaps, pending tasks and deadlines, expected deliveries with ETAs, and open alerts or escalations.
