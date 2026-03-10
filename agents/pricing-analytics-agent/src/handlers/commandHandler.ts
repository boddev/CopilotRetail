/**
 * Slash-command handlers for the Pricing & Analytics agent.
 *
 * Supported commands:
 *   /price-check          -- Check current price and margin for a product
 *   /competitor-analysis  -- View competitor pricing for a product
 *   /margin-report        -- Generate margin report for a period
 *   /promo-impact         -- Analyse the impact of a promotion
 *   /sales-dashboard      -- View sales dashboard with KPIs
 *   /price-recommend      -- Get AI-driven price recommendation
 */

import { Application, TurnState } from "@microsoft/teams-ai";

export function registerCommandHandlers(app: Application<TurnState>): void {
  // /price-check <itemNumber>
  app.message(/^\/price-check\s+(.+)$/i, async (context, _state) => {
    const itemNumber = context.activity.text?.match(/^\/price-check\s+(.+)$/i)?.[1]?.trim();
    // TODO: Fetch product pricing data from MCP server
    await context.sendActivity(
      `Looking up pricing for item ${itemNumber}...`,
    );
  });

  // /competitor-analysis <itemNumber>
  app.message(/^\/competitor-analysis\s+(.+)$/i, async (context, _state) => {
    const itemNumber = context.activity.text?.match(/^\/competitor-analysis\s+(.+)$/i)?.[1]?.trim();
    // TODO: Call pricingEngine.analyseCompetitorPricing(...)
    await context.sendActivity(
      `Fetching competitor prices for item ${itemNumber}...`,
    );
  });

  // /margin-report [period]
  app.message(/^\/margin-report(?:\s+(.+))?$/i, async (context, _state) => {
    const period = context.activity.text?.match(/^\/margin-report(?:\s+(.+))?$/i)?.[1]?.trim() ?? "MTD";
    // TODO: Call analyticsEngine.getMarginReport(...)
    await context.sendActivity(
      `Generating margin report for period: ${period}...`,
    );
  });

  // /promo-impact <promoId>
  app.message(/^\/promo-impact\s+(.+)$/i, async (context, _state) => {
    const promoId = context.activity.text?.match(/^\/promo-impact\s+(.+)$/i)?.[1]?.trim();
    // TODO: Analyse promotion lift, cannibalisation, and ROI
    await context.sendActivity(
      `Analysing impact of promotion ${promoId}...`,
    );
  });

  // /sales-dashboard [period]
  app.message(/^\/sales-dashboard(?:\s+(.+))?$/i, async (context, _state) => {
    const period = context.activity.text?.match(/^\/sales-dashboard(?:\s+(.+))?$/i)?.[1]?.trim() ?? "MTD";
    // TODO: Call analyticsEngine.buildSalesDashboard(...)
    const dashboard = [
      `**Sales Dashboard** (${period}) -- sample data\n`,
      "| Metric | Value | vs. Prior |",
      "|--------|-------|-----------|",
      "| Total Revenue | $842,500 | +4.2% |",
      "| Gross Margin | 38.5% | +0.8pp |",
      "| Units Sold | 12,340 | +2.1% |",
      "| Avg Transaction | $68.30 | +1.9% |",
      "| Transactions | 12,335 | +2.2% |",
    ].join("\n");

    await context.sendActivity(dashboard);
  });

  // /price-recommend <itemNumber>
  app.message(/^\/price-recommend\s+(.+)$/i, async (context, _state) => {
    const itemNumber = context.activity.text?.match(/^\/price-recommend\s+(.+)$/i)?.[1]?.trim();
    // TODO: Call pricingEngine.recommendPrice(...)
    await context.sendActivity(
      `Generating AI-driven price recommendation for item ${itemNumber}...`,
    );
  });
}
