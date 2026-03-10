# /competitor-analysis

## Description
Compares pricing against key competitors for a product or category. Shows price position, price index, and competitive gaps.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| sku | string | No | Specific SKU to compare |
| category | string | No | Category-level price comparison |
| competitors | string | No | Comma-separated competitor names (default: all tracked competitors) |
| metric | string | No | Comparison metric: price, price_index, gap_pct (default: price) |

## Example Usage
```
/competitor-analysis sku="NKE-AM90-BLK-10"
/competitor-analysis category="Running Shoes" competitors="FootLocker,Nordstrom,Amazon"
/competitor-analysis category="Athletic Footwear" metric="price_index"
```

## Expected Output
Comparison table showing: our price, each competitor's price, price gap ($ and %), our price index (100 = market average), price position (above/below/at market), and last updated timestamp for each competitor's price.
