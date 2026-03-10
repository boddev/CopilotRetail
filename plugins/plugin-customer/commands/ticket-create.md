# /ticket-create

## Description
Creates a customer service ticket for issue tracking and resolution. Automatically triages and routes to the appropriate team.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| customer_id | string | Yes | Customer ID |
| type | string | Yes | Ticket type: return, exchange, complaint, inquiry, damage, shipping |
| description | string | Yes | Description of the issue |
| priority | string | No | Priority: low, medium, high, urgent (default: auto-determined) |
| order_id | string | No | Related order ID if applicable |
| channel | string | No | Originating channel: store, phone, email, chat, social (default: current channel) |

## Example Usage
```
/ticket-create customer_id="CUST-98765" type="return" description="Item received in wrong size, requesting exchange" order_id="ORD-54321"
/ticket-create customer_id="CUST-98765" type="complaint" description="Poor experience with store associate" priority="high"
```

## Expected Output
Ticket confirmation with: ticket ID, type, priority, assigned team, estimated resolution time, and any immediate actions available (e.g., "Would you like to initiate a return label now?").
