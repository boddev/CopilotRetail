# Permission Checks

## Description
Permission and authorization rules that govern access to commands, data, and actions across all plugins.

## Key Concepts and Rules
- **Role-based access control (RBAC)**: Every command has a minimum role requirement. Check the user's role before executing any command.
- **Data scope restrictions**: Users can only access data within their organizational scope (store, district, region, company).
- **Sensitive data rules**: PII (customer names, emails, phone numbers) requires customer-service or manager role. Financial data (cost, margin) requires buyer or above.
- **Action permissions**: Destructive or high-impact actions (price changes, reorder approvals, schedule modifications) require explicit confirmation and appropriate role level.
- **Audit logging**: All data access and actions must be logged with user identity, timestamp, and scope for compliance purposes.
- **Delegation**: A manager can temporarily delegate permissions to a subordinate. Delegated permissions expire after 24 hours.

## Example Scenarios
1. Store associate tries /margin-report -> Denied: "This command requires Buyer role or above. Your current role: Store Associate."
2. Store manager tries to view another store's data -> Denied unless they have multi-store or district scope
3. Customer service rep accesses customer PII -> Allowed, but logged for audit with reason field required
