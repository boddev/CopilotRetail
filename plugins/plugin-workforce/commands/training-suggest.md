# /training-suggest

## Description
Recommends training courses and development paths for employees based on their current skills, role requirements, performance gaps, and career goals.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| employee_id | string | No | Specific employee to recommend training for |
| role | string | No | Target role for development (e.g., "assistant_manager", "visual_lead") |
| skill_gap | string | No | Specific skill gap to address |
| store_id | string | No | Recommend training for all employees at a store (default: user's store) |
| mandatory_only | boolean | No | Show only mandatory/compliance training due (default: false) |

## Example Usage
```
/training-suggest employee_id="EMP-4521" role="assistant_manager"
/training-suggest skill_gap="loss_prevention"
/training-suggest store_id="1042" mandatory_only=true
```

## Expected Output
Training recommendations showing: course name, description, duration, delivery method (online/in-store/classroom), priority (mandatory/recommended/optional), due date (if mandatory), relevance score, and enrollment link. For role-based development, shows a progression path with prerequisites.
