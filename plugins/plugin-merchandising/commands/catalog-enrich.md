# /catalog-enrich

## Description
Reviews and enriches product catalog entries with improved descriptions, attributes, and categorization. Identifies missing or low-quality product data.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| sku | string | No | Specific SKU to enrich |
| category | string | No | Enrich all products in a category |
| audit_only | boolean | No | Only report gaps without generating suggestions (default: false) |
| fields | string | No | Comma-separated fields to focus on: description, attributes, images, seo (default: all) |

## Example Usage
```
/catalog-enrich sku="NKE-AM90-BLK-10"
/catalog-enrich category="Running Shoes" audit_only=true
/catalog-enrich category="Accessories" fields="description,seo"
```

## Expected Output
A report showing current field completeness score, identified gaps, and enrichment suggestions. For each field, shows current value, suggested improvement, and quality score (1-10).
