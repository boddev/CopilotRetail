# Customer Profiling

## Description
Knowledge for building and interpreting comprehensive customer profiles that combine transactional, behavioral, and demographic data.

## Key Concepts and Rules
- **Profile components**: Demographics (age, location, household), Transactional (purchase history, AOV, frequency), Behavioral (browsing patterns, channel preference), Attitudinal (survey responses, NPS scores)
- **RFM scoring**: Recency (days since last purchase), Frequency (number of purchases in period), Monetary (total spend). Score each 1-5 and combine for segmentation.
- **Customer lifecycle stages**: Prospect -> New (first 90 days) -> Active -> At-risk (no purchase in 60-90 days) -> Lapsed (no purchase in 90-180 days) -> Lost (180+ days)
- **Privacy compliance**: Only use data the customer has consented to share. Follow GDPR/CCPA rules for data access, portability, and deletion requests.
- **Profile enrichment**: Augment first-party data with permissioned third-party data (demographics, psychographics) while maintaining data quality standards.
- **Golden record**: Maintain a single unified customer record across all channels. Resolve duplicate profiles through email, phone, and loyalty number matching.

## Example Scenarios
1. New customer just made second purchase -> Update lifecycle to "Active", calculate initial RFM score, trigger welcome series if not already sent
2. Customer has store purchases but no online account -> Suggest linking in-store loyalty to online profile for unified view
3. Customer requests data deletion -> Process GDPR/CCPA request, remove PII, retain anonymized transaction data for aggregate analytics
