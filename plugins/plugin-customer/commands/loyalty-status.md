# /loyalty-status

## Description
Displays a customer's loyalty program status, including current tier, points balance, pending rewards, and progress toward the next tier.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| customer_id | string | Yes | Customer ID or loyalty number |
| include_history | boolean | No | Include points earning and redemption history (default: false) |
| forecast | boolean | No | Show projected tier status at year end (default: false) |

## Example Usage
```
/loyalty-status customer_id="CUST-98765"
/loyalty-status customer_id="CUST-98765" include_history=true forecast=true
```

## Expected Output
Loyalty card showing: current tier (e.g., Silver, Gold, Platinum), points balance, points needed for next tier, available rewards/certificates, expiring points (within 30 days), tier qualification period, and annual spend to date.
