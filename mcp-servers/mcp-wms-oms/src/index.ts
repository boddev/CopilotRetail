import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { register as registerGetInventoryLevels } from "./tools/get-inventory-levels.js";
import { register as registerGetOrderStatus } from "./tools/get-order-status.js";
import { register as registerGetFulfillmentStatus } from "./tools/get-fulfillment-status.js";
import { register as registerGetShipmentTracking } from "./tools/get-shipment-tracking.js";
import { register as registerGetBackorderList } from "./tools/get-backorder-list.js";

const server = new McpServer({
  name: "mcp-wms-oms",
  version: "0.1.0",
  description: "Warehouse management and order management data from Dynamics 365 — inventory, orders, fulfillment, shipments, and backorders",
});

// Register all tools
registerGetInventoryLevels(server);
registerGetOrderStatus(server);
registerGetFulfillmentStatus(server);
registerGetShipmentTracking(server);
registerGetBackorderList(server);

// Start the server with stdio transport
async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-wms-oms server started on stdio");
}

main().catch((error) => {
  console.error("Fatal error starting mcp-wms-oms:", error);
  process.exit(1);
});
