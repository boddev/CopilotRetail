# /compliance-check

## Description
Runs a compliance check against store operating standards. Evaluates adherence to policies, procedures, and regulatory requirements for a specific store or across a district.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| store_id | string | Yes | Store ID to audit |
| area | string | No | Compliance area: safety, labor, merchandising, cash, all (default: all) |
| period | string | No | Evaluation period: today, wtd, mtd (default: mtd) |

## Example Usage
```
/compliance-check store_id="1042"
/compliance-check store_id="1042" area="safety" period="mtd"
```

## Expected Output
A compliance scorecard showing: overall compliance score (%), scores by area, specific violations or warnings with dates, required corrective actions, and deadlines for resolution.
