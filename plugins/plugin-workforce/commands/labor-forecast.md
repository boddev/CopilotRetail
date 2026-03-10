# /labor-forecast

## Description
Generates a labor demand forecast for a store based on projected sales, traffic patterns, and operational requirements.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| store_id | string | No | Store ID (default: user's assigned store) |
| period | string | No | Forecast period: next_week, next_2weeks, next_4weeks (default: next_week) |
| detail | string | No | Detail level: daily, hourly (default: daily) |
| include_events | boolean | No | Factor in known events (promotions, holidays) (default: true) |

## Example Usage
```
/labor-forecast
/labor-forecast store_id="1042" period="next_2weeks" detail="hourly"
/labor-forecast period="next_4weeks" include_events=true
```

## Expected Output
Labor demand forecast showing: forecasted sales by day/hour, recommended labor hours by department, required headcount by daypart, comparison to current schedule (over/under staffed indicators), estimated labor cost, and labor-to-sales ratio.
