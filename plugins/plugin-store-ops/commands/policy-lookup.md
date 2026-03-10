# /policy-lookup

## Description
Retrieves store policies and standard operating procedures by topic. Searches the policy knowledge base and returns the relevant policy with effective date and any regional variations.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| topic | string | Yes | Policy topic to search (e.g., "returns", "dress code", "opening procedures") |
| region | string | No | Region for region-specific policy variations (default: user's region) |
| format | string | No | Output format: summary, full, checklist (default: summary) |

## Example Usage
```
/policy-lookup topic="return policy"
/policy-lookup topic="cash handling" format="checklist"
/policy-lookup topic="employee discount" region="northeast"
```

## Expected Output
The relevant policy document with: policy title, effective date, last updated date, summary, full text (if requested), any exceptions or regional variations, and a link to the complete policy document.
