/**
 * Configuration constants for the Customer Engagement agent.
 */

export const SERVER_PORT = parseInt(process.env.PORT ?? "3005", 10);
export const BOT_ID = process.env.BOT_ID ?? "";
export const BOT_PASSWORD = process.env.BOT_PASSWORD ?? "";

/** MCP server endpoints used by this agent. */
export const MCP_CUSTOMER_URL =
  process.env.MCP_CUSTOMER_URL ?? "http://localhost:4003";
export const MCP_LOYALTY_URL =
  process.env.MCP_LOYALTY_URL ?? "http://localhost:4004";

/** Recommendation engine settings. */
export const RECOMMENDATION_MAX_RESULTS = 10;
export const CHURN_SCORE_THRESHOLD = 0.7;
