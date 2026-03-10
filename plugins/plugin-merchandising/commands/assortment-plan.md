# /assortment-plan

## Description
Generates or reviews an assortment plan for a category, showing product mix recommendations based on sales velocity, margin contribution, and customer demand patterns.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| category | string | Yes | Product category for the assortment plan |
| season | string | No | Target season: spring, summer, fall, winter, holiday (default: current) |
| cluster | string | No | Store cluster or tier: A, B, C, or specific cluster name |
| mode | string | No | "review" to analyze current assortment, "recommend" to generate new plan (default: review) |

## Example Usage
```
/assortment-plan category="Women's Dresses" season="spring" mode="recommend"
/assortment-plan category="Athletic Footwear" cluster="A"
```

## Expected Output
An assortment matrix showing: style count by price tier, breadth vs. depth recommendations, SKU rationalization suggestions, projected sales and margin by tier, and comparison to prior season assortment.
