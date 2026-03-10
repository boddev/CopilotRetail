import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "mcp-m365-graph",
  version: "0.1.0",
  description: "Microsoft 365 Graph API data — mail, calendar, Teams messages, files, and organizational directory",
});

// TODO: Register tools in Phase 2
// - search_emails
// - get_calendar_events
// - search_teams_messages
// - search_files
// - get_org_people

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-m365-graph server started on stdio");
}

main().catch((error) => {
  console.error("Fatal error starting mcp-m365-graph:", error);
  process.exit(1);
});
