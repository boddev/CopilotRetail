/**
 * Intent classification and domain routing logic.
 *
 * Maps user intents to specialist agents, supports concurrent dispatch
 * for cross-domain queries, and merges results through the responseComposer.
 */

import { TurnState } from "@microsoft/teams-ai";
import { RetailDomain } from "@copilot-retail/shared-types";
import { composeResponse } from "./responseComposer";
import { AGENT_ENDPOINTS, AgentEndpoint } from "../config";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A single route describing which agent should handle a portion of the query. */
export interface AgentRoute {
  domain: RetailDomain;
  confidence: number;
  agentEndpoint: AgentEndpoint;
  subQuery: string;
}

/** The output of the routing step before agent invocation. */
export interface RoutingResult {
  originalQuery: string;
  routes: AgentRoute[];
  isCrossDomain: boolean;
}

/** Response payload returned by a specialist agent. */
export interface AgentResponse {
  domain: RetailDomain;
  content: string;
  confidence: number;
  metadata?: Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// Domain keyword map (placeholder for a real classifier)
// ---------------------------------------------------------------------------
const DOMAIN_KEYWORDS: Record<RetailDomain, string[]> = {
  [RetailDomain.PRODUCT]: ["product", "assortment", "catalog", "merchandise", "planogram", "category"],
  [RetailDomain.STORE_OPS]: ["store", "operations", "open", "close", "compliance", "task"],
  [RetailDomain.INVENTORY]: ["inventory", "supply", "reorder", "stockout", "shipment", "warehouse", "lead time"],
  [RetailDomain.WORKFORCE]: ["schedule", "shift", "labor", "employee", "training", "workforce", "staffing"],
  [RetailDomain.CUSTOMER]: ["customer", "loyalty", "churn", "recommend", "engagement", "segment", "ticket"],
  [RetailDomain.PRICING]: ["price", "margin", "markdown", "promo", "discount", "competitor", "analytics"],
  [RetailDomain.ORDER]: ["order", "fulfillment", "return", "exchange"],
};

const DOMAIN_TO_ENDPOINT: Record<RetailDomain, string> = {
  [RetailDomain.PRODUCT]: "merchandising",
  [RetailDomain.STORE_OPS]: "storeOps",
  [RetailDomain.INVENTORY]: "supplyChain",
  [RetailDomain.WORKFORCE]: "workforce",
  [RetailDomain.CUSTOMER]: "customerEngagement",
  [RetailDomain.PRICING]: "pricingAnalytics",
  [RetailDomain.ORDER]: "storeOps", // Orders route to store-ops by default
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Classify the user query, determine target domain(s), and dispatch to
 * the appropriate specialist agent(s).
 *
 * @returns A synthesised plain-text response ready to send back to the user.
 */
export async function routeToAgent(
  userMessage: string,
  _state: TurnState,
): Promise<string> {
  const routingResult = classifyIntent(userMessage);

  if (routingResult.routes.length === 0) {
    return "I'm not sure which retail area you need help with. Try asking about inventory, pricing, customers, merchandising, store operations, supply chain, or workforce.";
  }

  // Dispatch to agents concurrently
  const agentResponses = await dispatchToAgents(routingResult);

  // Compose a single coherent response from one or more agent replies
  return composeResponse(routingResult, agentResponses);
}

// ---------------------------------------------------------------------------
// Intent classification (keyword-based placeholder)
// ---------------------------------------------------------------------------

/**
 * Simple keyword-based intent classifier.
 * TODO: Replace with LLM-based or ML classifier for production use.
 */
export function classifyIntent(query: string): RoutingResult {
  const lowerQuery = query.toLowerCase();
  const routes: AgentRoute[] = [];

  for (const [domain, keywords] of Object.entries(DOMAIN_KEYWORDS) as [RetailDomain, string[]][]) {
    const matchedKeywords = keywords.filter((kw) => lowerQuery.includes(kw));
    if (matchedKeywords.length > 0) {
      const endpointKey = DOMAIN_TO_ENDPOINT[domain];
      const agentEndpoint = AGENT_ENDPOINTS[endpointKey];
      if (agentEndpoint) {
        routes.push({
          domain,
          confidence: Math.min(matchedKeywords.length * 0.3, 1.0),
          agentEndpoint,
          subQuery: query, // TODO: Extract domain-specific sub-query
        });
      }
    }
  }

  // Sort by confidence descending
  routes.sort((a, b) => b.confidence - a.confidence);

  return {
    originalQuery: query,
    routes,
    isCrossDomain: routes.length > 1,
  };
}

// ---------------------------------------------------------------------------
// Agent dispatch
// ---------------------------------------------------------------------------

/**
 * Dispatch sub-queries to specialist agents concurrently.
 * TODO: Implement real HTTP calls to agent endpoints.
 */
async function dispatchToAgents(routing: RoutingResult): Promise<AgentResponse[]> {
  const promises = routing.routes.map(async (route): Promise<AgentResponse> => {
    // TODO: Replace with actual HTTP call to route.agentEndpoint.url
    // const response = await fetch(`${route.agentEndpoint.url}/api/query`, { ... });
    return {
      domain: route.domain,
      content: `[${route.agentEndpoint.name}] Placeholder response for: "${route.subQuery}"`,
      confidence: route.confidence,
    };
  });

  return Promise.all(promises);
}
