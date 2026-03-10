import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_inventory_levels",
    "Retrieve on-hand inventory levels by product, store, or warehouse. Returns quantities (on-hand, reserved, available, ordered), reorder points, safety stock levels, and batch/serial details.",
    {
      productId: z.string().optional().describe("Dynamics 365 product record ID"),
      storeId: z.string().optional().describe("Retail store ID"),
      warehouseId: z.string().optional().describe("Warehouse ID"),
      locationId: z.string().optional().describe("Specific warehouse location/bin ID"),
      belowReorderPoint: z
        .boolean()
        .optional()
        .describe("If true, return only items below their reorder point"),
    },
    async ({ productId, storeId, warehouseId, locationId, belowReorderPoint }) => {
      const result = await connector.getInventoryLevels({
        productId,
        storeId,
        warehouseId,
        locationId,
        belowReorderPoint,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
