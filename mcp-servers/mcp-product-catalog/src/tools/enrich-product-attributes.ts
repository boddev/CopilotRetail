import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "enrich_product_attributes",
    "Generate AI-enriched product attributes using product data, images, and descriptions. Returns suggested attributes with confidence scores, along with suggested categories and tags.",
    {
      productId: z.string().describe("Dynamics 365 product record ID to enrich"),
      enrichmentType: z
        .enum([
          "AutoTag",
          "DescriptionGeneration",
          "AttributeExtraction",
          "CategorySuggestion",
          "SEOOptimization",
        ])
        .describe("Type of AI enrichment to perform"),
    },
    async ({ productId, enrichmentType }) => {
      const result = await connector.enrichProductAttributes({
        productId,
        enrichmentType,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
