# /customer-lookup

## Description
Retrieves a customer profile including contact information, purchase history, loyalty status, preferences, and interaction history.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| customer_id | string | No | Customer ID or loyalty number |
| email | string | No | Customer email address |
| phone | string | No | Customer phone number |
| name | string | No | Customer name (partial match supported) |
| include | string | No | Comma-separated sections: profile, history, loyalty, preferences, interactions (default: profile,loyalty) |

## Example Usage
```
/customer-lookup customer_id="CUST-98765"
/customer-lookup email="jane.doe@email.com" include="profile,history,preferences"
/customer-lookup name="Jane Doe"
```

## Expected Output
Customer profile card showing: name, contact info (masked per PII rules), loyalty tier and points, lifetime value, last purchase date and amount, preferred categories, communication preferences, and open service tickets.
