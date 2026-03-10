/**
 * Configuration constants for the Orchestrator agent.
 */

/** Specialist agent endpoint configuration. */
export interface AgentEndpoint {
  name: string;
  url: string;
  healthCheckPath: string;
  timeoutMs: number;
}

/** MCP server connection configuration. */
export interface McpServerConfig {
  name: string;
  url: string;
  transportType: "stdio" | "sse" | "streamable-http";
}

/** Orchestrator agent endpoints -- populated from environment variables at runtime. */
export const AGENT_ENDPOINTS: Record<string, AgentEndpoint> = {
  merchandising: {
    name: "Merchandising Agent",
    url: process.env.MERCHANDISING_AGENT_URL ?? "http://localhost:3001",
    healthCheckPath: "/health",
    timeoutMs: 30_000,
  },
  storeOps: {
    name: "Store Ops Agent",
    url: process.env.STORE_OPS_AGENT_URL ?? "http://localhost:3002",
    healthCheckPath: "/health",
    timeoutMs: 30_000,
  },
  supplyChain: {
    name: "Supply Chain Agent",
    url: process.env.SUPPLY_CHAIN_AGENT_URL ?? "http://localhost:3003",
    healthCheckPath: "/health",
    timeoutMs: 30_000,
  },
  workforce: {
    name: "Workforce Agent",
    url: process.env.WORKFORCE_AGENT_URL ?? "http://localhost:3004",
    healthCheckPath: "/health",
    timeoutMs: 30_000,
  },
  customerEngagement: {
    name: "Customer Engagement Agent",
    url: process.env.CUSTOMER_ENGAGEMENT_AGENT_URL ?? "http://localhost:3005",
    healthCheckPath: "/health",
    timeoutMs: 30_000,
  },
  pricingAnalytics: {
    name: "Pricing & Analytics Agent",
    url: process.env.PRICING_ANALYTICS_AGENT_URL ?? "http://localhost:3006",
    healthCheckPath: "/health",
    timeoutMs: 30_000,
  },
};

/** MCP server URLs for tool access. */
export const MCP_SERVERS: McpServerConfig[] = [
  {
    name: "d365-commerce",
    url: process.env.MCP_D365_COMMERCE_URL ?? "http://localhost:4001",
    transportType: "streamable-http",
  },
  {
    name: "store-graph",
    url: process.env.MCP_STORE_GRAPH_URL ?? "http://localhost:4002",
    transportType: "streamable-http",
  },
];

/** Bot / server configuration. */
export const SERVER_PORT = parseInt(process.env.PORT ?? "3978", 10);
export const BOT_ID = process.env.BOT_ID ?? "";
export const BOT_PASSWORD = process.env.BOT_PASSWORD ?? "";
