import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "mcp-workforce",
  version: "0.1.0",
  description: "Workforce management data — staff scheduling, labor analytics, performance metrics, and attendance",
});

// TODO: Register tools in Phase 3
// - get_staff_schedule
// - get_labor_analytics
// - get_staff_performance
// - get_attendance_summary
// - get_staffing_forecast

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-workforce server started on stdio");
}

main().catch((error) => {
  console.error("Fatal error starting mcp-workforce:", error);
  process.exit(1);
});
