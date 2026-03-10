import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "mcp-commerce",
  version: "0.1.0",
  description: "E-commerce platform data — storefront configuration, promotions, pricing rules, and online channel analytics",
});

// TODO: Register tools in Phase 3
// - get_storefront_config
// - get_active_promotions
// - get_pricing_rules
// - get_channel_analytics
// - get_cart_abandonment

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-commerce server started on stdio");
}

main().catch((error) => {
  console.error("Fatal error starting mcp-commerce:", error);
  process.exit(1);
});
