# Intent Classification

## Description
Classifies user intent from natural language input to route queries to the correct domain agent. This is the first processing step for every user message.

## Key Concepts and Rules
- **Primary intents**: inventory, pricing, customer, workforce, store-ops, supply-chain, general
- **Multi-intent detection**: A single message may contain multiple intents (e.g., "Check inventory and price for SKU 12345"). Identify all intents and route to the primary domain first.
- **Confidence threshold**: Route to a domain agent only when confidence >= 0.7. Below that, ask a clarifying question.
- **Fallback**: If no domain matches with sufficient confidence, keep the conversation in core-retail context and offer suggestions.
- **Context awareness**: Prior conversation turns should influence classification. If the user has been discussing inventory, a vague follow-up like "what about store 1042?" should stay in the inventory domain.

## Example Scenarios
1. "How much do we have of the Nike Air Max 90 in size 10?" -> merchandising (inventory-check), confidence: 0.95
2. "What's our return policy for electronics?" -> store-ops (policy-lookup), confidence: 0.92
3. "Show me top customers in the loyalty program" -> customer (loyalty-status), confidence: 0.88
4. "Can you help me?" -> general (retail-help), confidence: 0.5 -> ask clarifying question
5. "Check if we have stock and what price competitors are charging" -> multi-intent: merchandising + pricing
