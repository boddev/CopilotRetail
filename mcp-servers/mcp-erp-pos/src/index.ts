import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { register as registerGetSalesData } from "./tools/get-sales-data.js";
import { register as registerGetTransactionHistory } from "./tools/get-transaction-history.js";
import { register as registerGetFinancialSummary } from "./tools/get-financial-summary.js";
import { register as registerGetStorePerformance } from "./tools/get-store-performance.js";
import { register as registerGetProductSales } from "./tools/get-product-sales.js";

const server = new McpServer({
  name: "mcp-erp-pos",
  version: "0.1.0",
  description: "ERP & POS data from Dynamics 365 Commerce — sales, transactions, financials, and store performance",
});

// Register all tools
registerGetSalesData(server);
registerGetTransactionHistory(server);
registerGetFinancialSummary(server);
registerGetStorePerformance(server);
registerGetProductSales(server);

// Start the server with stdio transport
async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-erp-pos server started on stdio");
}

main().catch((error) => {
  console.error("Fatal error starting mcp-erp-pos:", error);
  process.exit(1);
});
