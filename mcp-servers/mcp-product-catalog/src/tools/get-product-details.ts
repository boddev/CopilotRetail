import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_product_details",
    "Retrieve full product details by product ID including description, category, pricing, dimensions, media gallery, variants, attributes, and related products.",
    {
      productId: z.string().describe("Dynamics 365 product record ID"),
      includeVariants: z
        .boolean()
        .optional()
        .describe("Include product variants (sizes, colors, etc.). Default true."),
      includeMedia: z
        .boolean()
        .optional()
        .describe("Include media gallery URLs. Default true."),
    },
    async ({ productId, includeVariants, includeMedia }) => {
      const result = await connector.getProductDetails({
        productId,
        includeVariants,
        includeMedia,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
