# /vendor-scorecard

## Description
Generates a performance scorecard for a vendor based on delivery reliability, quality, pricing compliance, and communication.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| vendor | string | Yes | Vendor name or ID |
| period | string | No | Evaluation period: qtd, ytd, last_quarter, last_year (default: ytd) |
| compare | boolean | No | Include comparison to vendor average in same category (default: false) |

## Example Usage
```
/vendor-scorecard vendor="Nike"
/vendor-scorecard vendor="Nike" period="last_quarter" compare=true
```

## Expected Output
Scorecard showing: overall score (0-100), on-time delivery rate, fill rate (units shipped vs. ordered), quality rejection rate, ASN accuracy, lead time consistency, pricing compliance, and trend vs. prior period. Includes rating tier (Preferred, Approved, Probation, Suspended).
