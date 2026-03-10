import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_product_attributes",
    "Retrieve all attributes and variant dimensions for a product. Includes attribute groups, data types, values, and units of measure.",
    {
      productId: z.string().describe("Dynamics 365 product record ID"),
      attributeGroupId: z
        .string()
        .optional()
        .describe("Filter to a specific attribute group (e.g. 'TechnicalSpecs', 'Materials')"),
    },
    async ({ productId, attributeGroupId }) => {
      const result = await connector.getProductAttributes({
        productId,
        attributeGroupId,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
