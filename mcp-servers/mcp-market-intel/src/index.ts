import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "mcp-market-intel",
  version: "0.1.0",
  description: "Market intelligence data — competitive pricing, trend analysis, market share, and consumer sentiment",
});

// TODO: Register tools in Phase 2
// - get_competitive_pricing
// - get_market_trends
// - get_market_share
// - get_consumer_sentiment
// - get_category_benchmarks

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-market-intel server started on stdio");
}

main().catch((error) => {
  console.error("Fatal error starting mcp-market-intel:", error);
  process.exit(1);
});
