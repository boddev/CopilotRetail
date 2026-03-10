import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_backorder_list",
    "Retrieve the list of backordered items including product details, customer orders, expected arrival dates, days on backorder, supplier info, and associated purchase orders.",
    {
      storeId: z.string().optional().describe("Filter to a specific store"),
      warehouseId: z.string().optional().describe("Filter to a specific warehouse"),
      categoryId: z.string().optional().describe("Filter to a product category"),
      sortBy: z
        .enum(["DaysOnBackorder", "Priority", "ExpectedArrival", "Quantity"])
        .optional()
        .describe("Sort field. Defaults to DaysOnBackorder desc."),
      limit: z.number().min(1).max(200).optional().describe("Max results to return. Default 50."),
    },
    async ({ storeId, warehouseId, categoryId, sortBy, limit }) => {
      const result = await connector.getBackorderList({
        storeId,
        warehouseId,
        categoryId,
        sortBy,
        limit,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
