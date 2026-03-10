import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_financial_summary",
    "Retrieve financial summary including gross/net revenue, COGS, gross margin, operating expenses, and net income. Supports breakdown by store and fiscal period.",
    {
      storeId: z.string().optional().describe("Dynamics 365 store ID. Omit for company-wide summary."),
      period: z
        .enum(["Daily", "Weekly", "Monthly", "Quarterly", "Yearly"])
        .describe("Reporting period granularity"),
      fiscalYear: z
        .number()
        .optional()
        .describe("Fiscal year (e.g. 2026). Defaults to current fiscal year."),
    },
    async ({ storeId, period, fiscalYear }) => {
      const result = await connector.getFinancialSummary({
        storeId,
        period,
        fiscalYear,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
