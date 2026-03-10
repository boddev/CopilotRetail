# /summarize-session

## Description
Generates a concise summary of the current conversation session, including key topics discussed, decisions made, actions taken, and any outstanding items.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| format | string | No | Output format: text, bullet, structured (default: bullet) |
| include_data | boolean | No | Include referenced data points and metrics (default: false) |

## Example Usage
```
/summarize-session
/summarize-session format="structured" include_data=true
```

## Expected Output
A structured summary containing: topics covered, key data points referenced, decisions or recommendations made, actions completed, and any pending follow-up items with their status.
