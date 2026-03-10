# /retail-help

## Description
Displays a summary of all available domains, commands, and capabilities within CopilotRetail. Acts as the primary entry point for new users and a quick reference for experienced users.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| domain | string | No | Filter help to a specific domain (e.g., "merchandising", "store-ops") |
| verbose | boolean | No | Show extended descriptions and examples (default: false) |

## Example Usage
```
/retail-help
/retail-help domain="merchandising"
/retail-help verbose=true
```

## Expected Output
A structured list of available domains and their commands, grouped by domain. Each entry includes the command name, a one-line description, and required role/permissions. When a domain filter is applied, shows only that domain's commands with full parameter details.
