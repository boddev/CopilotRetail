# Response Synthesis

## Description
Combines responses from multiple domain agents into a single coherent response for the user. Handles deduplication, conflict resolution, and formatting.

## Key Concepts and Rules
- **Merge strategy**: When multiple agents contribute data, organize by relevance to the original query, not by agent source
- **Conflict resolution**: If agents return contradictory data (e.g., different stock counts), flag the discrepancy and cite both sources with timestamps
- **Tone consistency**: All synthesized responses should match the established tone for the user's role (executive summary for HQ, actionable detail for store managers)
- **Data attribution**: Always indicate which system/domain provided each data point
- **Length management**: Synthesized responses should not exceed reasonable length. Summarize and offer drill-down options for detailed data

## Example Scenarios
1. Query spans inventory + pricing: Present a unified product view with stock levels and pricing side by side
2. Query returns conflicting store performance data from ERP vs POS: Note the discrepancy with timestamps and recommend which source to trust
3. Multi-store query returns 50+ rows: Summarize top/bottom performers and offer to show full list
