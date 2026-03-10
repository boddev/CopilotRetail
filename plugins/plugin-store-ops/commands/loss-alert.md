# /loss-alert

## Description
Displays active loss prevention alerts and suspicious activity flags for a store. Includes shrinkage trends, exception-based reporting triggers, and incident history.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| store_id | string | No | Store ID (default: user's assigned store) |
| severity | string | No | Filter by severity: critical, high, medium, low (default: all) |
| period | string | No | Time period: today, wtd, mtd (default: wtd) |
| type | string | No | Alert type: shrinkage, exception, incident, refund, void (default: all) |

## Example Usage
```
/loss-alert store_id="1042"
/loss-alert severity="critical"
/loss-alert type="refund" period="mtd"
```

## Expected Output
A list of active alerts with: alert ID, type, severity, description, timestamp, associated employee or transaction ID (if applicable), current status, and recommended action steps.
