import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { register as registerSearchProducts } from "./tools/search-products.js";
import { register as registerGetProductDetails } from "./tools/get-product-details.js";
import { register as registerGetProductAttributes } from "./tools/get-product-attributes.js";
import { register as registerGetSimilarProducts } from "./tools/get-similar-products.js";
import { register as registerEnrichProductAttributes } from "./tools/enrich-product-attributes.js";

const server = new McpServer({
  name: "mcp-product-catalog",
  version: "0.1.0",
  description: "Product catalog data from Dynamics 365 Commerce — search, details, attributes, similarity, and AI enrichment",
});

// Register all tools
registerSearchProducts(server);
registerGetProductDetails(server);
registerGetProductAttributes(server);
registerGetSimilarProducts(server);
registerEnrichProductAttributes(server);

// Start the server with stdio transport
async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-product-catalog server started on stdio");
}

main().catch((error) => {
  console.error("Fatal error starting mcp-product-catalog:", error);
  process.exit(1);
});
