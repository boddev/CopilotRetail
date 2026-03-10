import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_sales_data",
    "Retrieve aggregated sales data for a store or across all stores within a date range. Returns total revenue, transaction counts, average transaction value, and channel breakdown (in-store, online, mobile).",
    {
      storeId: z.string().optional().describe("Dynamics 365 store ID. Omit for all stores."),
      startDate: z.string().describe("Start date in ISO 8601 format (YYYY-MM-DD)"),
      endDate: z.string().describe("End date in ISO 8601 format (YYYY-MM-DD)"),
      channel: z
        .enum(["InStore", "Online", "Mobile", "All"])
        .optional()
        .describe("Sales channel filter. Defaults to All."),
    },
    async ({ storeId, startDate, endDate, channel }) => {
      const result = await connector.getSalesData({
        storeId,
        startDate,
        endDate,
        channel,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
