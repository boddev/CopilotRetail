# /escalate

## Description
Escalates the current conversation or issue to a human support agent. Packages the conversation history, context, and any relevant data into an escalation ticket.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| priority | string | No | Escalation priority: low, medium, high, critical (default: medium) |
| reason | string | Yes | Brief description of why escalation is needed |
| department | string | No | Target department for escalation (e.g., "IT", "management", "compliance") |

## Example Usage
```
/escalate reason="Customer requesting refund above automated approval limit"
/escalate reason="POS system outage at store 1042" priority="critical" department="IT"
```

## Expected Output
An escalation ticket ID, the assigned department, estimated response time, and a summary of the packaged context sent to the human agent.
