import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_order_status",
    "Retrieve the full status of an order by order ID, including customer info, line items, fulfillment status, payment status, shipping address, and associated shipments with tracking numbers.",
    {
      orderId: z.string().describe("Dynamics 365 order ID or order number"),
    },
    async ({ orderId }) => {
      const result = await connector.getOrderStatus({ orderId });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
