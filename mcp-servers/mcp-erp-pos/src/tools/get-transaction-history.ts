import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { connector } from "../connectors/dynamics365.js";

export function register(server: McpServer): void {
  server.tool(
    "get_transaction_history",
    "Retrieve detailed POS transaction history including line items, payment methods, and discounts. Supports filtering by store, terminal, date range, and transaction type.",
    {
      storeId: z.string().optional().describe("Dynamics 365 store ID"),
      terminalId: z.string().optional().describe("POS terminal ID"),
      startDate: z.string().describe("Start date in ISO 8601 format (YYYY-MM-DD)"),
      endDate: z.string().describe("End date in ISO 8601 format (YYYY-MM-DD)"),
      transactionType: z
        .enum(["Sales", "Returns", "Voids", "SuspendedTransactions", "All"])
        .optional()
        .describe("Filter by transaction type. Defaults to All."),
      limit: z
        .number()
        .min(1)
        .max(500)
        .optional()
        .describe("Maximum number of transactions to return. Default 100."),
    },
    async ({ storeId, terminalId, startDate, endDate, transactionType, limit }) => {
      const result = await connector.getTransactionHistory({
        storeId,
        terminalId,
        startDate,
        endDate,
        transactionType,
        limit,
      });

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
