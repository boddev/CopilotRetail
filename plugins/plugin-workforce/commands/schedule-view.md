# /schedule-view

## Description
Displays the work schedule for a store, showing employee shifts, coverage by department, and any open shifts or gaps.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| store_id | string | No | Store ID (default: user's assigned store) |
| date | string | No | Date or date range in YYYY-MM-DD format (default: current week) |
| department | string | No | Filter by department: sales_floor, cashier, stockroom, management (default: all) |
| employee_id | string | No | View schedule for a specific employee |

## Example Usage
```
/schedule-view
/schedule-view date="2026-03-09" department="sales_floor"
/schedule-view employee_id="EMP-4521" date="2026-03-09:2026-03-15"
```

## Expected Output
A schedule grid showing: employee names, shift times (start-end), department assignment, total scheduled hours, overtime flags, break times, and any open/unfilled shifts highlighted. Summary row shows total coverage hours by daypart.
