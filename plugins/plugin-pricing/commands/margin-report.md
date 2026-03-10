# /margin-report

## Description
Generates a margin analysis report for a product, category, or department showing gross margin, markup, and margin trends.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| scope | string | Yes | Scope: sku, category, department, or company |
| id | string | No | SKU, category name, or department name (required unless scope is company) |
| period | string | No | Time period: wtd, mtd, qtd, ytd (default: mtd) |
| compare | string | No | Compare to: ly (last year), plan, prior_period (default: plan) |

## Example Usage
```
/margin-report scope="category" id="Athletic Footwear" period="qtd"
/margin-report scope="sku" id="NKE-AM90-BLK-10" compare="ly"
/margin-report scope="company" period="ytd"
```

## Expected Output
Margin report showing: net sales, cost of goods, gross margin $, gross margin %, initial markup %, maintained markup %, markdown $ and % of sales, comparison to target/LY with variance, and margin trend over time.
