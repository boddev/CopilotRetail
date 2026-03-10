/**
 * Configuration constants for the Pricing & Analytics agent.
 */

export const SERVER_PORT = parseInt(process.env.PORT ?? "3006", 10);
export const BOT_ID = process.env.BOT_ID ?? "";
export const BOT_PASSWORD = process.env.BOT_PASSWORD ?? "";

/** MCP server endpoints used by this agent. */
export const MCP_PRICING_URL =
  process.env.MCP_PRICING_URL ?? "http://localhost:4005";
export const MCP_ANALYTICS_URL =
  process.env.MCP_ANALYTICS_URL ?? "http://localhost:4006";

/** Pricing engine defaults. */
export const DEFAULT_ELASTICITY = -1.5;
export const MIN_MARGIN_PERCENT = 0.15;
export const MARKDOWN_CADENCE_DAYS = 7;
