import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_fulfillment_status",
    "Retrieve the fulfillment pipeline showing picking, packing, and shipping status for orders. Filter by store, warehouse, status, or date range.",
    {
      storeId: z.string().optional().describe("Filter to a specific store"),
      warehouseId: z.string().optional().describe("Filter to a specific warehouse"),
      status: z
        .enum(["Pending", "Picking", "Packing", "Shipped", "Delivered", "Cancelled", "All"])
        .optional()
        .describe("Filter by fulfillment status. Defaults to All."),
      startDate: z.string().optional().describe("Start date filter in ISO 8601 format (YYYY-MM-DD)"),
      endDate: z.string().optional().describe("End date filter in ISO 8601 format (YYYY-MM-DD)"),
      limit: z.number().min(1).max(200).optional().describe("Max results to return. Default 50."),
    },
    async ({ storeId, warehouseId, status, startDate, endDate, limit }) => {
      const result = await connector.getFulfillmentStatus({
        storeId,
        warehouseId,
        status,
        startDate,
        endDate,
        limit,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
