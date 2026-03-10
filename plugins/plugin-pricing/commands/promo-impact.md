# /promo-impact

## Description
Analyzes the impact of a promotion on sales, margin, traffic, and customer behavior. Can evaluate running or completed promotions.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| promo_id | string | No | Specific promotion ID to analyze |
| promo_type | string | No | Filter by type: percent_off, bogo, gwp, clearance, loyalty_exclusive |
| period | string | No | Time period for analysis (default: promotion duration) |
| include_halo | boolean | No | Include halo effect analysis on non-promoted items (default: false) |

## Example Usage
```
/promo-impact promo_id="PROMO-2026-SPRING-001"
/promo-impact promo_type="bogo" period="qtd" include_halo=true
```

## Expected Output
Promotion analysis showing: incremental sales vs. baseline, margin impact ($ and %), units sold (promoted vs. non-promoted period), traffic lift, new customer acquisition, cannibalization of regular-price sales, halo effect on adjacent categories (if requested), and ROI of the promotion.
