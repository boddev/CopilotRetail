# /task-assign

## Description
Creates and assigns operational tasks to store team members. Tracks task status, priority, and completion deadlines.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| title | string | Yes | Task title/description |
| assignee | string | Yes | Employee name or ID to assign the task to |
| priority | string | No | Priority: low, medium, high, urgent (default: medium) |
| due | string | No | Due date/time in YYYY-MM-DD or YYYY-MM-DDTHH:MM format (default: end of current shift) |
| category | string | No | Task category: merchandising, cleaning, receiving, admin, customer (default: admin) |

## Example Usage
```
/task-assign title="Restock size run on wall display A3" assignee="jsmith" priority="high" category="merchandising"
/task-assign title="Process morning delivery - 12 cartons" assignee="mgarcia" due="2026-03-05T12:00" category="receiving"
```

## Expected Output
Confirmation with: task ID, title, assignee, priority, due date, category, and status (assigned). A notification is sent to the assignee.
