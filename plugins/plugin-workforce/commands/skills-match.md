# /skills-match

## Description
Matches available employees to tasks or roles based on their skills, certifications, and experience. Useful for task assignment, cross-training planning, and hiring needs.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| skill | string | No | Required skill to match (e.g., "visual_merchandising", "cashier", "keyholder") |
| role | string | No | Role to fill (e.g., "opening_manager", "fitting_room_lead") |
| store_id | string | No | Store ID (default: user's assigned store) |
| available_only | boolean | No | Only show employees currently available/scheduled (default: false) |

## Example Usage
```
/skills-match skill="visual_merchandising"
/skills-match role="opening_manager" available_only=true
/skills-match skill="loss_prevention" store_id="1042"
```

## Expected Output
A ranked list of matching employees showing: name, employee ID, matching skills/certifications, proficiency level (beginner/intermediate/expert), current schedule status, and any notes (e.g., "certification expires in 30 days").
