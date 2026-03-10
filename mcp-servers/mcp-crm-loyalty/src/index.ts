import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "mcp-crm-loyalty",
  version: "0.1.0",
  description: "CRM and loyalty program data from Dynamics 365 — customer profiles, loyalty tiers, rewards, and engagement history",
});

// TODO: Register tools in Phase 2
// - get_customer_profile
// - get_loyalty_status
// - get_purchase_history
// - get_customer_segments
// - get_campaign_performance

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-crm-loyalty server started on stdio");
}

main().catch((error) => {
  console.error("Fatal error starting mcp-crm-loyalty:", error);
  process.exit(1);
});
