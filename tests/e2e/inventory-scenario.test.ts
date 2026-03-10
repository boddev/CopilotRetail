/**
 * E2E test — Inventory scenario
 *
 * Full flow: user asks "What's the stock level for SKU-12345 at Store 001?"
 *   -> orchestrator classifies intent as inventory_query
 *   -> routes to merchandising/inventory agent
 *   -> agent calls mcp-wms-oms get_inventory_levels tool
 *   -> response is formatted and returned to user
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import type { InventoryLevel, StockoutRisk, ReorderSuggestion } from "@copilot-retail/shared-types";

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

const mockInventoryLevel: InventoryLevel = {
  productId: "PROD-12345",
  itemNumber: "SKU-12345",
  storeId: "STORE-001",
  warehouseId: null,
  onHandQuantity: 42,
  reservedQuantity: 5,
  availableQuantity: 37,
  inTransitQuantity: 100,
  reorderPoint: 25,
  safetyStock: 10,
  unitOfMeasure: "EA",
  lastCountDate: "2026-03-04",
  lastReceivedDate: "2026-03-01",
  updatedDate: "2026-03-05T08:30:00Z",
};

const mockStockoutRisk: StockoutRisk = {
  productId: "PROD-12345",
  itemNumber: "SKU-12345",
  storeId: "STORE-001",
  currentOnHand: 42,
  averageDailySales: 8.5,
  daysOfSupply: 4.9,
  riskLevel: "high",
  projectedStockoutDate: "2026-03-10",
  recommendedAction: "Expedite incoming transfer of 100 units currently in transit",
  estimatedRevenueLoss: 2125.0,
  assessedDate: "2026-03-05",
};

const mockReorderSuggestion: ReorderSuggestion = {
  suggestionId: "REORDER-001",
  productId: "PROD-12345",
  itemNumber: "SKU-12345",
  storeId: "STORE-001",
  vendorId: "VENDOR-050",
  currentOnHand: 42,
  projectedDemand: 170,
  suggestedOrderQuantity: 200,
  reorderPoint: 25,
  estimatedLeadTimeDays: 5,
  estimatedDeliveryDate: "2026-03-10",
  priority: "high",
  status: "pending",
  createdDate: "2026-03-05",
};

// ---------------------------------------------------------------------------
// Simulated service layers
// ---------------------------------------------------------------------------

interface UserMessage {
  text: string;
  userId: string;
  sessionId: string;
}

interface CopilotResponse {
  sessionId: string;
  agentChain: string[];
  mcpToolsCalled: string[];
  responseText: string;
  structuredData?: unknown;
}

const mcpWmsOms = {
  getInventoryLevels: vi.fn<[string, string], Promise<InventoryLevel>>(),
  getStockoutRisk: vi.fn<[string, string], Promise<StockoutRisk>>(),
  getReorderSuggestions: vi.fn<[string, string], Promise<ReorderSuggestion[]>>(),
};

async function processUserMessage(message: UserMessage): Promise<CopilotResponse> {
  const agentChain: string[] = ["orchestrator"];
  const mcpToolsCalled: string[] = [];

  // Step 1: Orchestrator classifies intent
  const lower = message.text.toLowerCase();
  const isInventoryQuery =
    lower.includes("stock") || lower.includes("inventory") || lower.includes("sku");

  if (!isInventoryQuery) {
    return {
      sessionId: message.sessionId,
      agentChain,
      mcpToolsCalled,
      responseText: "I can help with inventory queries. Please ask about stock levels or SKUs.",
    };
  }

  // Step 2: Route to merchandising/inventory agent
  agentChain.push("merchandising-inventory-agent");

  // Step 3: Extract parameters from the user message
  const skuMatch = message.text.match(/SKU-(\d+)/i);
  const storeMatch = message.text.match(/Store\s+(\d+)/i);
  const sku = skuMatch ? `SKU-${skuMatch[1]}` : "UNKNOWN";
  const storeId = storeMatch ? `STORE-${storeMatch[1]}` : "STORE-001";

  // Step 4: Call MCP tools
  mcpToolsCalled.push("mcp-wms-oms:get_inventory_levels");
  const inventoryData = await mcpWmsOms.getInventoryLevels(sku, storeId);

  // Step 5: Enrich with stockout risk if on-hand is near reorder point
  let stockoutData: StockoutRisk | null = null;
  if (inventoryData.onHandQuantity <= inventoryData.reorderPoint * 2) {
    mcpToolsCalled.push("mcp-wms-oms:get_stockout_risk");
    stockoutData = await mcpWmsOms.getStockoutRisk(sku, storeId);
  }

  // Step 6: Get reorder suggestions if risk is high
  let reorderSuggestions: ReorderSuggestion[] = [];
  if (stockoutData && (stockoutData.riskLevel === "high" || stockoutData.riskLevel === "critical")) {
    mcpToolsCalled.push("mcp-wms-oms:get_reorder_suggestions");
    reorderSuggestions = await mcpWmsOms.getReorderSuggestions(sku, storeId);
  }

  // Step 7: Format response
  let responseText = `**Inventory for ${inventoryData.itemNumber} at ${inventoryData.storeId}:**\n`;
  responseText += `- On-hand: ${inventoryData.onHandQuantity} ${inventoryData.unitOfMeasure}\n`;
  responseText += `- Available: ${inventoryData.availableQuantity} ${inventoryData.unitOfMeasure}\n`;
  responseText += `- Reserved: ${inventoryData.reservedQuantity} ${inventoryData.unitOfMeasure}\n`;
  responseText += `- In transit: ${inventoryData.inTransitQuantity} ${inventoryData.unitOfMeasure}\n`;
  responseText += `- Last counted: ${inventoryData.lastCountDate}\n`;

  if (stockoutData) {
    responseText += `\n**Stockout Risk: ${stockoutData.riskLevel.toUpperCase()}**\n`;
    responseText += `- Days of supply: ${stockoutData.daysOfSupply}\n`;
    responseText += `- Projected stockout: ${stockoutData.projectedStockoutDate}\n`;
    responseText += `- Recommended action: ${stockoutData.recommendedAction}\n`;
  }

  if (reorderSuggestions.length > 0) {
    const suggestion = reorderSuggestions[0];
    responseText += `\n**Reorder Suggestion:**\n`;
    responseText += `- Suggested order: ${suggestion.suggestedOrderQuantity} units\n`;
    responseText += `- Estimated delivery: ${suggestion.estimatedDeliveryDate}\n`;
    responseText += `- Priority: ${suggestion.priority}\n`;
  }

  return {
    sessionId: message.sessionId,
    agentChain,
    mcpToolsCalled,
    responseText,
    structuredData: {
      inventory: inventoryData,
      stockoutRisk: stockoutData,
      reorderSuggestions,
    },
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("E2E: Inventory stock level query", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mcpWmsOms.getInventoryLevels.mockResolvedValue(mockInventoryLevel);
    mcpWmsOms.getStockoutRisk.mockResolvedValue(mockStockoutRisk);
    mcpWmsOms.getReorderSuggestions.mockResolvedValue([mockReorderSuggestion]);
  });

  it("processes a stock level query end-to-end", async () => {
    const response = await processUserMessage({
      text: "What's the stock level for SKU-12345 at Store 001?",
      userId: "user-mgr-001",
      sessionId: "session-e2e-001",
    });

    // Verify agent chain
    expect(response.agentChain).toEqual([
      "orchestrator",
      "merchandising-inventory-agent",
    ]);

    // Verify MCP tools were called
    expect(response.mcpToolsCalled).toContain("mcp-wms-oms:get_inventory_levels");
    expect(mcpWmsOms.getInventoryLevels).toHaveBeenCalledWith("SKU-12345", "STORE-001");

    // Verify response content
    expect(response.responseText).toContain("SKU-12345");
    expect(response.responseText).toContain("STORE-001");
    expect(response.responseText).toContain("On-hand: 42");
    expect(response.responseText).toContain("Available: 37");
  });

  it("enriches response with stockout risk when inventory is low", async () => {
    const response = await processUserMessage({
      text: "What's the stock level for SKU-12345 at Store 001?",
      userId: "user-mgr-001",
      sessionId: "session-e2e-002",
    });

    // onHandQuantity (42) <= reorderPoint * 2 (50), so stockout risk should be checked
    expect(response.mcpToolsCalled).toContain("mcp-wms-oms:get_stockout_risk");
    expect(response.responseText).toContain("Stockout Risk: HIGH");
    expect(response.responseText).toContain("Days of supply: 4.9");
    expect(response.responseText).toContain("Projected stockout: 2026-03-10");
  });

  it("includes reorder suggestions when stockout risk is high", async () => {
    const response = await processUserMessage({
      text: "What's the stock level for SKU-12345 at Store 001?",
      userId: "user-mgr-001",
      sessionId: "session-e2e-003",
    });

    expect(response.mcpToolsCalled).toContain("mcp-wms-oms:get_reorder_suggestions");
    expect(response.responseText).toContain("Reorder Suggestion");
    expect(response.responseText).toContain("200 units");
    expect(response.responseText).toContain("Priority: high");
  });

  it("skips stockout risk check when inventory is well above reorder point", async () => {
    mcpWmsOms.getInventoryLevels.mockResolvedValue({
      ...mockInventoryLevel,
      onHandQuantity: 500,
      availableQuantity: 480,
    });

    const response = await processUserMessage({
      text: "What's the stock level for SKU-12345 at Store 001?",
      userId: "user-mgr-001",
      sessionId: "session-e2e-004",
    });

    expect(response.mcpToolsCalled).not.toContain("mcp-wms-oms:get_stockout_risk");
    expect(response.mcpToolsCalled).not.toContain("mcp-wms-oms:get_reorder_suggestions");
    expect(response.responseText).not.toContain("Stockout Risk");
    expect(response.responseText).toContain("On-hand: 500");
  });

  it("returns structured data for downstream consumption", async () => {
    const response = await processUserMessage({
      text: "What's the stock level for SKU-12345 at Store 001?",
      userId: "user-mgr-001",
      sessionId: "session-e2e-005",
    });

    const data = response.structuredData as {
      inventory: InventoryLevel;
      stockoutRisk: StockoutRisk | null;
      reorderSuggestions: ReorderSuggestion[];
    };

    expect(data.inventory.itemNumber).toBe("SKU-12345");
    expect(data.stockoutRisk).not.toBeNull();
    expect(data.stockoutRisk!.riskLevel).toBe("high");
    expect(data.reorderSuggestions).toHaveLength(1);
    expect(data.reorderSuggestions[0].suggestedOrderQuantity).toBe(200);
  });
});
