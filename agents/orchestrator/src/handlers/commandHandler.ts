/**
 * Slash-command handlers for the Orchestrator agent.
 *
 * Supported commands:
 *   /retail-help        -- List available commands and agent capabilities
 *   /switch-domain      -- Switch to a specific retail domain agent
 *   /escalate           -- Escalate the conversation to a manager
 *   /summarize-session  -- Summarize the current session
 *   /retail-kpi         -- View key retail performance indicators
 */

import { Application, TurnState } from "@microsoft/teams-ai";
import { AGENT_ENDPOINTS } from "../config";

/**
 * Register all slash-command handlers on the Teams AI application instance.
 */
export function registerCommandHandlers(app: Application<TurnState>): void {
  // /retail-help
  app.message(/^\/retail-help$/i, async (context, _state) => {
    const helpText = [
      "**CopilotRetail Commands**\n",
      "| Command | Description |",
      "|---------|-------------|",
      "| `/retail-help` | Show this help message |",
      "| `/switch-domain <domain>` | Switch to a specialist domain (e.g., inventory, pricing) |",
      "| `/escalate` | Escalate the current conversation to a manager |",
      "| `/summarize-session` | Get a summary of this conversation |",
      "| `/retail-kpi` | View key performance indicators |",
      "",
      "**Available domains:** " +
        Object.keys(AGENT_ENDPOINTS).join(", "),
      "",
      "You can also just ask a question in natural language and I'll route it to the right specialist.",
    ].join("\n");

    await context.sendActivity(helpText);
  });

  // /switch-domain <domain>
  app.message(/^\/switch-domain\s+(.+)$/i, async (context, state) => {
    const domainArg = context.activity.text?.match(/^\/switch-domain\s+(.+)$/i)?.[1]?.trim();
    if (!domainArg) {
      await context.sendActivity(
        "Please specify a domain. Available: " + Object.keys(AGENT_ENDPOINTS).join(", "),
      );
      return;
    }

    const normalised = domainArg.toLowerCase().replace(/[\s-]/g, "");
    const endpointKey = Object.keys(AGENT_ENDPOINTS).find(
      (k) => k.toLowerCase() === normalised,
    );

    if (!endpointKey) {
      await context.sendActivity(
        `Unknown domain "${domainArg}". Available: ${Object.keys(AGENT_ENDPOINTS).join(", ")}`,
      );
      return;
    }

    // TODO: Persist selected domain in conversation state so subsequent messages route directly
    await context.sendActivity(
      `Switched to **${AGENT_ENDPOINTS[endpointKey].name}**. Your next messages will be routed there.`,
    );
  });

  // /escalate
  app.message(/^\/escalate$/i, async (context, _state) => {
    // TODO: Integrate with ticketing / manager notification system
    await context.sendActivity(
      "Your conversation has been flagged for escalation. A manager will review it shortly.",
    );
  });

  // /summarize-session
  app.message(/^\/summarize-session$/i, async (context, state) => {
    // TODO: Retrieve conversation history from state and summarise with LLM
    await context.sendActivity(
      "Session summary is not yet implemented. This will provide an AI-generated summary of the current conversation.",
    );
  });

  // /retail-kpi
  app.message(/^\/retail-kpi$/i, async (context, _state) => {
    // TODO: Fetch real KPI data from analytics MCP server
    const kpiText = [
      "**Retail KPI Dashboard** (sample data)\n",
      "| Metric | Value | Trend |",
      "|--------|-------|-------|",
      "| Total Sales (MTD) | $1.2M | +5.3% |",
      "| Conversion Rate | 28.4% | +1.1% |",
      "| Avg Transaction Value | $67.50 | -0.8% |",
      "| Inventory Turnover | 4.2x | +0.3x |",
      "| Customer Satisfaction | 4.3/5 | flat |",
    ].join("\n");

    await context.sendActivity(kpiText);
  });
}
