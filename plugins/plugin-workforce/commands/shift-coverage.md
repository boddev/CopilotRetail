# /shift-coverage

## Description
Identifies shift coverage gaps and suggests solutions including available employees, swap opportunities, and overtime options.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| store_id | string | No | Store ID (default: user's assigned store) |
| date | string | No | Date to check coverage (default: today) |
| shift | string | No | Specific shift: open, mid, close, all (default: all) |
| auto_solve | boolean | No | Automatically suggest coverage solutions (default: true) |

## Example Usage
```
/shift-coverage
/shift-coverage date="2026-03-07" shift="close"
/shift-coverage store_id="1042" date="2026-03-09" auto_solve=true
```

## Expected Output
Coverage report showing: required headcount by shift/department, current scheduled headcount, gaps identified, and suggested solutions (available on-call employees, overtime candidates, shift swap possibilities, and neighboring store borrowing options) with estimated cost impact.
