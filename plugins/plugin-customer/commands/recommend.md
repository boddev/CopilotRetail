# /recommend

## Description
Generates personalized product recommendations for a customer based on their purchase history, browsing behavior, preferences, and similar customer patterns.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| customer_id | string | No | Customer ID for personalized recommendations |
| category | string | No | Limit recommendations to a category |
| occasion | string | No | Occasion context: casual, work, formal, athletic, gift |
| budget | number | No | Maximum price point |
| count | integer | No | Number of recommendations to return (default: 5) |

## Example Usage
```
/recommend customer_id="CUST-98765"
/recommend customer_id="CUST-98765" category="Dresses" occasion="formal" budget=200
/recommend category="Running Shoes" count=10
```

## Expected Output
A ranked list of recommended products with: product name, SKU, price, image reference, relevance score, reason for recommendation (e.g., "Based on your recent purchase of...", "Customers like you also bought..."), and current availability.
