# /supply-risk

## Description
Identifies and assesses supply chain risks including vendor concentration, geopolitical factors, single-source dependencies, and disruption scenarios.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| category | string | No | Product category to assess |
| vendor | string | No | Specific vendor to assess |
| risk_type | string | No | Type of risk: vendor, logistics, geopolitical, quality, all (default: all) |
| scenario | string | No | Run a disruption scenario: port_closure, vendor_bankruptcy, tariff_increase |

## Example Usage
```
/supply-risk category="Athletic Footwear"
/supply-risk vendor="Nike" risk_type="vendor"
/supply-risk scenario="port_closure" category="Electronics"
```

## Expected Output
Risk assessment showing: overall risk score (low/medium/high/critical), specific risk factors identified, affected SKUs and revenue exposure, mitigation recommendations, alternative vendor options, and estimated impact duration.
