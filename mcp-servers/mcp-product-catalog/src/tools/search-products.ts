import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "search_products",
    "Search the product catalog by text query, category, price range, and attributes. Returns matching products with names, prices, categories, ratings, and availability.",
    {
      query: z.string().describe("Free-text search query for product name, description, or SKU"),
      categoryId: z.string().optional().describe("Filter to a specific category hierarchy node"),
      attributes: z
        .record(z.string())
        .optional()
        .describe("Key-value pairs of product attributes to filter by (e.g. { 'Color': 'Red', 'Size': 'L' })"),
      minPrice: z.number().optional().describe("Minimum price filter"),
      maxPrice: z.number().optional().describe("Maximum price filter"),
      sortBy: z
        .enum(["ProductName", "BasePrice", "AverageRating", "Relevance"])
        .optional()
        .describe("Sort field. Defaults to Relevance."),
      sortDirection: z.enum(["asc", "desc"]).optional().describe("Sort direction. Defaults to asc."),
      limit: z.number().min(1).max(100).optional().describe("Max results to return. Default 20."),
      offset: z.number().min(0).optional().describe("Pagination offset. Default 0."),
    },
    async ({ query, categoryId, attributes, minPrice, maxPrice, sortBy, sortDirection, limit, offset }) => {
      const result = await connector.searchProducts({
        query,
        categoryId,
        attributes,
        minPrice,
        maxPrice,
        sortBy,
        sortDirection,
        limit,
        offset,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
