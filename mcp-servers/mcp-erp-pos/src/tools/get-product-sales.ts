import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_product_sales",
    "Retrieve product-level sales data including units sold, revenue, average selling price, return rate, and margin. Supports filtering by product, category, or store, with per-store breakdown.",
    {
      productId: z.string().optional().describe("Dynamics 365 product record ID"),
      categoryId: z.string().optional().describe("Product category hierarchy ID"),
      storeId: z.string().optional().describe("Filter to a specific store"),
      startDate: z.string().describe("Start date in ISO 8601 format (YYYY-MM-DD)"),
      endDate: z.string().describe("End date in ISO 8601 format (YYYY-MM-DD)"),
      topN: z
        .number()
        .min(1)
        .max(100)
        .optional()
        .describe("Return top N products by revenue. Default 20."),
    },
    async ({ productId, categoryId, storeId, startDate, endDate, topN }) => {
      const result = await connector.getProductSales({
        productId,
        categoryId,
        storeId,
        startDate,
        endDate,
        topN,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
