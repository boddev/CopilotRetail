/**
 * Integration tests — Orchestrator intent routing
 *
 * Verifies that the orchestrator correctly classifies user intents and
 * dispatches them to the appropriate domain-specialist agents.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import type { RetailDomain, UserRole } from "@copilot-retail/shared-types";

// ---------------------------------------------------------------------------
// Types that mirror the orchestrator's internal routing contracts
// ---------------------------------------------------------------------------

interface RoutingDecision {
  intent: string;
  targetDomains: RetailDomain[];
  confidence: number;
  requiresMultiAgent: boolean;
}

interface OrchestratorRequest {
  userMessage: string;
  userRole: UserRole;
  conversationId: string;
  sessionContext?: Record<string, unknown>;
}

interface AgentResponse {
  domain: RetailDomain;
  content: string;
  toolsUsed: string[];
  confidence: number;
}

interface OrchestratorResponse {
  conversationId: string;
  routing: RoutingDecision;
  agentResponses: AgentResponse[];
  synthesizedResponse: string;
}

// ---------------------------------------------------------------------------
// Mock orchestrator service (stands in for the real Custom Engine Agent)
// ---------------------------------------------------------------------------

function classifyIntent(message: string): RoutingDecision {
  const lower = message.toLowerCase();

  if (lower.includes("stock") || lower.includes("inventory") || lower.includes("sku")) {
    return {
      intent: "inventory_query",
      targetDomains: ["INVENTORY"] as unknown as RetailDomain[],
      confidence: 0.95,
      requiresMultiAgent: false,
    };
  }

  if (lower.includes("price") || lower.includes("margin") || lower.includes("discount")) {
    return {
      intent: "pricing_query",
      targetDomains: ["PRICING"] as unknown as RetailDomain[],
      confidence: 0.92,
      requiresMultiAgent: false,
    };
  }

  if (lower.includes("customer") || lower.includes("loyalty") || lower.includes("member")) {
    return {
      intent: "customer_query",
      targetDomains: ["CUSTOMER"] as unknown as RetailDomain[],
      confidence: 0.93,
      requiresMultiAgent: false,
    };
  }

  if (
    lower.includes("black friday") ||
    lower.includes("holiday prep") ||
    lower.includes("seasonal planning")
  ) {
    return {
      intent: "cross_domain_planning",
      targetDomains: [
        "INVENTORY",
        "PRICING",
        "WORKFORCE",
      ] as unknown as RetailDomain[],
      confidence: 0.88,
      requiresMultiAgent: true,
    };
  }

  if (lower.includes("schedule") || lower.includes("shift") || lower.includes("staffing")) {
    return {
      intent: "workforce_query",
      targetDomains: ["WORKFORCE"] as unknown as RetailDomain[],
      confidence: 0.91,
      requiresMultiAgent: false,
    };
  }

  if (lower.includes("order") || lower.includes("shipment") || lower.includes("fulfillment")) {
    return {
      intent: "order_query",
      targetDomains: ["ORDER"] as unknown as RetailDomain[],
      confidence: 0.90,
      requiresMultiAgent: false,
    };
  }

  return {
    intent: "unknown",
    targetDomains: [],
    confidence: 0.0,
    requiresMultiAgent: false,
  };
}

async function routeToAgents(request: OrchestratorRequest): Promise<OrchestratorResponse> {
  const routing = classifyIntent(request.userMessage);

  const agentResponses: AgentResponse[] = routing.targetDomains.map((domain) => ({
    domain,
    content: `Response from ${domain} agent`,
    toolsUsed: [`get_${domain.toString().toLowerCase()}_data`],
    confidence: routing.confidence,
  }));

  const synthesizedResponse =
    agentResponses.length > 1
      ? `Combined insights from ${agentResponses.map((r) => r.domain).join(", ")}: ${agentResponses.map((r) => r.content).join("; ")}`
      : agentResponses[0]?.content ?? "I'm sorry, I couldn't understand your request.";

  return {
    conversationId: request.conversationId,
    routing,
    agentResponses,
    synthesizedResponse,
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("Orchestrator routing — intent classification", () => {
  it("routes inventory queries to the merchandising/inventory agent", () => {
    const decision = classifyIntent("What's the stock level for SKU-12345 at Store 001?");
    expect(decision.intent).toBe("inventory_query");
    expect(decision.targetDomains).toContain("INVENTORY");
    expect(decision.confidence).toBeGreaterThan(0.8);
    expect(decision.requiresMultiAgent).toBe(false);
  });

  it("routes pricing queries to the pricing agent", () => {
    const decision = classifyIntent("What is the current price and margin for item ABC-100?");
    expect(decision.intent).toBe("pricing_query");
    expect(decision.targetDomains).toContain("PRICING");
    expect(decision.confidence).toBeGreaterThan(0.8);
    expect(decision.requiresMultiAgent).toBe(false);
  });

  it("routes customer queries to the customer engagement agent", () => {
    const decision = classifyIntent("Show me loyalty status for customer John Smith");
    expect(decision.intent).toBe("customer_query");
    expect(decision.targetDomains).toContain("CUSTOMER");
    expect(decision.confidence).toBeGreaterThan(0.8);
    expect(decision.requiresMultiAgent).toBe(false);
  });

  it("routes cross-domain queries to multiple agents", () => {
    const decision = classifyIntent("Prepare for Black Friday — inventory, pricing, and staffing");
    expect(decision.intent).toBe("cross_domain_planning");
    expect(decision.targetDomains).toContain("INVENTORY");
    expect(decision.targetDomains).toContain("PRICING");
    expect(decision.targetDomains).toContain("WORKFORCE");
    expect(decision.requiresMultiAgent).toBe(true);
  });

  it("routes workforce queries to the workforce agent", () => {
    const decision = classifyIntent("Show me the schedule for Store 001 next week");
    expect(decision.intent).toBe("workforce_query");
    expect(decision.targetDomains).toContain("WORKFORCE");
    expect(decision.requiresMultiAgent).toBe(false);
  });

  it("returns unknown intent for unrecognizable messages", () => {
    const decision = classifyIntent("Tell me a joke");
    expect(decision.intent).toBe("unknown");
    expect(decision.targetDomains).toHaveLength(0);
    expect(decision.confidence).toBe(0.0);
  });
});

describe("Orchestrator routing — agent dispatch", () => {
  it("dispatches a single-domain query and returns one agent response", async () => {
    const response = await routeToAgents({
      userMessage: "What's the stock level for SKU-12345?",
      userRole: "STORE_MANAGER" as unknown as UserRole,
      conversationId: "conv-001",
    });

    expect(response.conversationId).toBe("conv-001");
    expect(response.routing.intent).toBe("inventory_query");
    expect(response.agentResponses).toHaveLength(1);
    expect(response.agentResponses[0].domain).toBe("INVENTORY");
    expect(response.agentResponses[0].toolsUsed.length).toBeGreaterThan(0);
    expect(response.synthesizedResponse).toContain("INVENTORY");
  });

  it("dispatches a cross-domain query and synthesizes multiple agent responses", async () => {
    const response = await routeToAgents({
      userMessage: "Prepare for Black Friday sales event",
      userRole: "HQ_BUYER" as unknown as UserRole,
      conversationId: "conv-002",
    });

    expect(response.routing.requiresMultiAgent).toBe(true);
    expect(response.agentResponses.length).toBeGreaterThanOrEqual(2);

    const domains = response.agentResponses.map((r) => r.domain);
    expect(domains).toContain("INVENTORY");
    expect(domains).toContain("PRICING");

    // Synthesized response should reference all domains
    expect(response.synthesizedResponse).toContain("INVENTORY");
    expect(response.synthesizedResponse).toContain("PRICING");
  });

  it("handles unknown intents gracefully", async () => {
    const response = await routeToAgents({
      userMessage: "What is the meaning of life?",
      userRole: "STORE_MANAGER" as unknown as UserRole,
      conversationId: "conv-003",
    });

    expect(response.routing.intent).toBe("unknown");
    expect(response.agentResponses).toHaveLength(0);
    expect(response.synthesizedResponse).toContain("couldn't understand");
  });
});
