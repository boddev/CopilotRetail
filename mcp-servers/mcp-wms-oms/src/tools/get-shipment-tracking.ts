import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_shipment_tracking",
    "Track a shipment by shipment ID, order ID, or carrier tracking number. Returns carrier details, status, estimated/actual delivery dates, weight, and full tracking event history.",
    {
      shipmentId: z.string().optional().describe("Dynamics 365 shipment ID"),
      orderId: z.string().optional().describe("Order ID to look up shipments for"),
      trackingNumber: z.string().optional().describe("Carrier tracking number"),
    },
    async ({ shipmentId, orderId, trackingNumber }) => {
      if (!shipmentId && !orderId && !trackingNumber) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                error: "At least one of shipmentId, orderId, or trackingNumber must be provided",
              }),
            },
          ],
          isError: true,
        };
      }

      const result = await connector.getShipmentTracking({
        shipmentId,
        orderId,
        trackingNumber,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
