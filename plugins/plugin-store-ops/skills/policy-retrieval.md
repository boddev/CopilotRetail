# Policy Retrieval

## Description
Knowledge for searching, interpreting, and presenting store operating policies and procedures to users in a contextually relevant way.

## Key Concepts and Rules
- **Policy hierarchy**: Company-wide policies override regional policies, which override store-level exceptions. Always present the applicable version.
- **Effective dating**: Policies have effective dates and expiration dates. Always serve the currently effective version. Flag if a policy update is pending.
- **Interpretation guidance**: Present policies in plain language. For complex policies (e.g., FMLA, ADA accommodations), recommend consulting HR or legal rather than interpreting edge cases.
- **Regional variations**: Some policies vary by state/province (e.g., return windows, break requirements, minimum wage). Always check the user's region.
- **Audit trail**: Log all policy lookups for compliance reporting. If a user accesses a sensitive policy (termination, harassment), log with extra detail.
- **Version control**: Maintain history of policy changes. Users should be able to see what changed and when.

## Example Scenarios
1. Store associate asks about return policy -> Serve current return policy with any regional exceptions, highlight time limits and conditions
2. Manager asks about break requirements -> Check state labor law requirements and serve the more restrictive of company policy vs. state law
3. New policy just went into effect -> Highlight what changed from the previous version and flag required training or acknowledgment
