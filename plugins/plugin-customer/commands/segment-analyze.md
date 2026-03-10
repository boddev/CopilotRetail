# /segment-analyze

## Description
Analyzes a customer segment to understand demographics, behavior patterns, value distribution, and growth opportunities.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| segment | string | Yes | Segment name or criteria (e.g., "Gold tier", "Lapsed 90d", "High-value millennials") |
| metrics | string | No | Specific metrics: size, spend, frequency, retention, ltv (default: all) |
| compare_to | string | No | Compare against another segment or total customer base |

## Example Usage
```
/segment-analyze segment="Gold tier"
/segment-analyze segment="Lapsed 90d" compare_to="Active customers"
/segment-analyze segment="High-value millennials" metrics="spend,frequency,retention"
```

## Expected Output
Segment profile showing: segment size, average and median spend, purchase frequency, retention rate, top categories, preferred channels, CLV distribution, growth/decline trend, and key differentiators vs. comparison group.
