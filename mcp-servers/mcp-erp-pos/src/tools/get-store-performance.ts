import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_store_performance",
    "Retrieve comprehensive store performance metrics including revenue, footfall, conversion rate, sales per square foot, labor cost percentage, shrinkage, and customer satisfaction scores. Includes comparison to prior period.",
    {
      storeId: z.string().describe("Dynamics 365 store ID"),
      startDate: z.string().describe("Start date in ISO 8601 format (YYYY-MM-DD)"),
      endDate: z.string().describe("End date in ISO 8601 format (YYYY-MM-DD)"),
      metrics: z
        .array(
          z.enum([
            "Revenue",
            "Transactions",
            "BasketSize",
            "Footfall",
            "ConversionRate",
            "SalesPerSqFt",
            "LaborCost",
            "Shrinkage",
            "CSAT",
          ])
        )
        .optional()
        .describe("Specific metrics to include. Omit for all metrics."),
    },
    async ({ storeId, startDate, endDate, metrics }) => {
      const result = await connector.getStorePerformance({
        storeId,
        startDate,
        endDate,
        metrics,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
