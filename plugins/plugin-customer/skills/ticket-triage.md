# Ticket Triage

## Description
Knowledge for automatically categorizing, prioritizing, and routing customer service tickets to the appropriate resolution team.

## Key Concepts and Rules
- **Auto-categorization**: Classify tickets by type (return, exchange, complaint, inquiry, damage, shipping, billing) based on text analysis of the description.
- **Priority scoring**: Combine factors: customer tier (Platinum=+2, Gold=+1), issue severity, order value, time sensitivity, sentiment score.
- **SLA targets**: Urgent: 2 hours. High: 4 hours. Medium: 24 hours. Low: 48 hours. Measure first response time and resolution time separately.
- **Routing rules**: Returns/exchanges -> fulfillment team. Complaints -> customer experience team. Billing -> finance team. Technical issues -> IT support.
- **Escalation triggers**: Auto-escalate if SLA is at 80% of target time, if customer has sent 3+ messages without response, or if sentiment is highly negative.
- **Resolution paths**: Offer self-service options first (return label, FAQ link). If self-service is declined or insufficient, route to human agent with full context.
- **Duplicate detection**: Check for existing open tickets for the same customer and order before creating a new ticket. Merge if duplicate.

## Example Scenarios
1. Platinum customer reports wrong item received -> Auto-categorize: shipping error. Priority: High (tier bonus). Route: fulfillment. Suggest immediate reshipping.
2. Customer submits third message on same issue -> Auto-escalate, flag SLA risk, assign to senior agent
3. Five tickets about same product defect in one day -> Flag as potential product quality issue, create aggregate alert for merchandising team
