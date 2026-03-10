import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "mcp-external-data",
  version: "0.1.0",
  description: "External data sources — weather forecasts, demographic data, economic indicators, and social media trends",
});

// TODO: Register tools in Phase 3
// - get_weather_forecast
// - get_demographic_data
// - get_economic_indicators
// - get_social_trends
// - get_foot_traffic_data

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-external-data server started on stdio");
}

main().catch((error) => {
  console.error("Fatal error starting mcp-external-data:", error);
  process.exit(1);
});
