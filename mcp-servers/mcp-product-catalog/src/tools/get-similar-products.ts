import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_similar_products",
    "Find products similar to a given product based on attributes, category, price range, or collaborative filtering. Returns similarity scores and matched attributes.",
    {
      productId: z.string().describe("Dynamics 365 product record ID to find similar products for"),
      maxResults: z
        .number()
        .min(1)
        .max(50)
        .optional()
        .describe("Maximum number of similar products to return. Default 10."),
      strategy: z
        .enum(["Attributes", "Category", "Collaborative", "Hybrid"])
        .optional()
        .describe("Similarity matching strategy. Defaults to Hybrid."),
    },
    async ({ productId, maxResults, strategy }) => {
      const result = await connector.getSimilarProducts({
        productId,
        maxResults,
        strategy,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
