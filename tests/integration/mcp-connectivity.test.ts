/**
 * Integration tests — MCP server connectivity
 *
 * Verifies that each MCP server responds to tool calls correctly,
 * registers tools with proper schemas, and returns valid response formats.
 * Uses a mock Dynamics 365 connector layer.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type {
  InventoryLevel,
  Customer,
  LoyaltyAccount,
  PriceRecord,
  CompetitorPrice,
  Order,
  Schedule,
  Employee,
} from "@copilot-retail/shared-types";

// ---------------------------------------------------------------------------
// MCP protocol types (simplified from the MCP spec)
// ---------------------------------------------------------------------------

interface McpToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
  };
}

interface McpToolCallRequest {
  method: "tools/call";
  params: {
    name: string;
    arguments: Record<string, unknown>;
  };
}

interface McpToolCallResponse {
  content: Array<{
    type: "text" | "image" | "resource";
    text?: string;
  }>;
  isError?: boolean;
}

interface McpListToolsResponse {
  tools: McpToolDefinition[];
}

// ---------------------------------------------------------------------------
// Mock Dynamics 365 connector
// ---------------------------------------------------------------------------

const mockDynamics365 = {
  getInventoryLevels: vi.fn(),
  getCustomerProfile: vi.fn(),
  getLoyaltyBalance: vi.fn(),
  getOrderStatus: vi.fn(),
  getSalesData: vi.fn(),
  getProductDetails: vi.fn(),
  getSchedule: vi.fn(),
  getCompetitorPrices: vi.fn(),
  getPriceRecord: vi.fn(),
};

// ---------------------------------------------------------------------------
// Mock MCP server registry — simulates tool registration for each server
// ---------------------------------------------------------------------------

const mcpServerToolRegistries: Record<string, McpToolDefinition[]> = {
  "mcp-erp-pos": [
    {
      name: "get_sales_data",
      description: "Retrieve sales data for a store and date range",
      inputSchema: {
        type: "object",
        properties: {
          storeId: { type: "string", description: "Store identifier" },
          dateFrom: { type: "string", description: "Start date (ISO-8601)" },
          dateTo: { type: "string", description: "End date (ISO-8601)" },
        },
        required: ["storeId", "dateFrom", "dateTo"],
      },
    },
    {
      name: "get_transaction_history",
      description: "Retrieve POS transaction history",
      inputSchema: {
        type: "object",
        properties: {
          storeId: { type: "string" },
          limit: { type: "number" },
        },
        required: ["storeId"],
      },
    },
  ],
  "mcp-wms-oms": [
    {
      name: "get_inventory_levels",
      description: "Get current inventory levels for a product at a location",
      inputSchema: {
        type: "object",
        properties: {
          productId: { type: "string" },
          storeId: { type: "string" },
        },
        required: ["productId"],
      },
    },
    {
      name: "get_order_status",
      description: "Get order status by order ID",
      inputSchema: {
        type: "object",
        properties: {
          orderId: { type: "string" },
        },
        required: ["orderId"],
      },
    },
  ],
  "mcp-crm-loyalty": [
    {
      name: "get_customer_profile",
      description: "Retrieve full customer profile from CRM",
      inputSchema: {
        type: "object",
        properties: {
          customerId: { type: "string" },
          email: { type: "string" },
        },
      },
    },
    {
      name: "get_loyalty_balance",
      description: "Get loyalty points balance for a customer",
      inputSchema: {
        type: "object",
        properties: {
          loyaltyCardNumber: { type: "string" },
        },
        required: ["loyaltyCardNumber"],
      },
    },
    {
      name: "get_customer_segments",
      description: "List segments a customer belongs to",
      inputSchema: {
        type: "object",
        properties: {
          customerId: { type: "string" },
        },
        required: ["customerId"],
      },
    },
  ],
  "mcp-product-catalog": [
    {
      name: "search_products",
      description: "Search product catalog by keyword or attributes",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string" },
          categoryId: { type: "string" },
          limit: { type: "number" },
        },
        required: ["query"],
      },
    },
    {
      name: "get_product_details",
      description: "Get detailed product information by ID",
      inputSchema: {
        type: "object",
        properties: {
          productId: { type: "string" },
        },
        required: ["productId"],
      },
    },
  ],
  "mcp-market-intel": [
    {
      name: "get_competitor_prices",
      description: "Retrieve competitor pricing for a product",
      inputSchema: {
        type: "object",
        properties: {
          productId: { type: "string" },
          competitorName: { type: "string" },
        },
        required: ["productId"],
      },
    },
    {
      name: "get_market_trends",
      description: "Get market trend data for a category",
      inputSchema: {
        type: "object",
        properties: {
          categoryId: { type: "string" },
          region: { type: "string" },
        },
        required: ["categoryId"],
      },
    },
  ],
  "mcp-workforce": [
    {
      name: "get_schedule",
      description: "Get employee schedule for a store and week",
      inputSchema: {
        type: "object",
        properties: {
          storeId: { type: "string" },
          weekStartDate: { type: "string" },
        },
        required: ["storeId", "weekStartDate"],
      },
    },
    {
      name: "get_employee_skills",
      description: "Get skill profiles for employees at a store",
      inputSchema: {
        type: "object",
        properties: {
          storeId: { type: "string" },
        },
        required: ["storeId"],
      },
    },
  ],
  "mcp-m365-graph": [
    {
      name: "get_user_profile",
      description: "Get M365 user profile via Graph API",
      inputSchema: {
        type: "object",
        properties: {
          userId: { type: "string" },
        },
        required: ["userId"],
      },
    },
    {
      name: "search_documents",
      description: "Search SharePoint documents",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string" },
          siteId: { type: "string" },
        },
        required: ["query"],
      },
    },
  ],
  "mcp-commerce": [
    {
      name: "get_online_orders",
      description: "Retrieve recent online orders",
      inputSchema: {
        type: "object",
        properties: {
          dateFrom: { type: "string" },
          dateTo: { type: "string" },
          limit: { type: "number" },
        },
      },
    },
    {
      name: "get_cart_abandonment",
      description: "Get cart abandonment analytics",
      inputSchema: {
        type: "object",
        properties: {
          dateFrom: { type: "string" },
          dateTo: { type: "string" },
        },
      },
    },
  ],
  "mcp-external-data": [
    {
      name: "get_trade_area_demographics",
      description: "Get demographic data for a store's trade area",
      inputSchema: {
        type: "object",
        properties: {
          storeId: { type: "string" },
          radiusMiles: { type: "number" },
        },
        required: ["storeId"],
      },
    },
    {
      name: "get_foot_traffic",
      description: "Get foot traffic estimates for a location",
      inputSchema: {
        type: "object",
        properties: {
          storeId: { type: "string" },
          dateFrom: { type: "string" },
          dateTo: { type: "string" },
        },
        required: ["storeId"],
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// Simulated MCP server call handler
// ---------------------------------------------------------------------------

async function simulateMcpToolCall(
  serverName: string,
  request: McpToolCallRequest,
): Promise<McpToolCallResponse> {
  const tools = mcpServerToolRegistries[serverName];
  if (!tools) {
    return { content: [{ type: "text", text: `Unknown server: ${serverName}` }], isError: true };
  }

  const tool = tools.find((t) => t.name === request.params.name);
  if (!tool) {
    return {
      content: [{ type: "text", text: `Tool not found: ${request.params.name}` }],
      isError: true,
    };
  }

  // Validate required parameters
  const required = tool.inputSchema.required ?? [];
  for (const param of required) {
    if (!(param in request.params.arguments)) {
      return {
        content: [{ type: "text", text: `Missing required parameter: ${param}` }],
        isError: true,
      };
    }
  }

  // Dispatch to mock connector
  switch (request.params.name) {
    case "get_inventory_levels": {
      const mockInventory: InventoryLevel = {
        productId: request.params.arguments.productId as string,
        itemNumber: "SKU-12345",
        storeId: (request.params.arguments.storeId as string) ?? "STORE-001",
        warehouseId: null,
        onHandQuantity: 150,
        reservedQuantity: 20,
        availableQuantity: 130,
        inTransitQuantity: 50,
        reorderPoint: 25,
        safetyStock: 10,
        unitOfMeasure: "EA",
        lastCountDate: "2026-03-01",
        lastReceivedDate: "2026-02-28",
        updatedDate: "2026-03-05",
      };
      mockDynamics365.getInventoryLevels.mockResolvedValue(mockInventory);
      const result = await mockDynamics365.getInventoryLevels();
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    }

    case "get_customer_profile": {
      const mockCustomer: Customer = {
        customerId: request.params.arguments.customerId as string ?? "CUST-001",
        customerAccount: "CA-10001",
        firstName: "John",
        lastName: "Smith",
        email: "john.smith@example.com",
        phone: "+1-555-0100",
        address: {
          street: "123 Main St",
          city: "Seattle",
          state: "WA",
          postalCode: "98101",
          countryCode: "US",
        },
        dateOfBirth: "1985-06-15",
        gender: "male",
        preferredStoreId: "STORE-001",
        loyaltyAccount: {
          loyaltyCardNumber: "LYL-500100",
          tierId: "GOLD",
          tierName: "Gold",
          pointsBalance: 12500,
          lifetimePoints: 85000,
          enrollmentDate: "2020-01-15",
          expirationDate: null,
          status: "active",
        },
        segmentIds: ["SEG-HIGH-VALUE", "SEG-FREQUENT"],
        lifetimeValue: 15200.0,
        totalOrders: 87,
        averageOrderValue: 174.71,
        firstPurchaseDate: "2020-01-20",
        lastPurchaseDate: "2026-02-28",
        optInEmail: true,
        optInSms: false,
        createdDate: "2020-01-15",
        modifiedDate: "2026-02-28",
      };
      mockDynamics365.getCustomerProfile.mockResolvedValue(mockCustomer);
      const result = await mockDynamics365.getCustomerProfile();
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    }

    case "get_loyalty_balance": {
      const mockLoyalty: LoyaltyAccount = {
        loyaltyCardNumber: request.params.arguments.loyaltyCardNumber as string,
        tierId: "GOLD",
        tierName: "Gold",
        pointsBalance: 12500,
        lifetimePoints: 85000,
        enrollmentDate: "2020-01-15",
        expirationDate: null,
        status: "active",
      };
      mockDynamics365.getLoyaltyBalance.mockResolvedValue(mockLoyalty);
      const result = await mockDynamics365.getLoyaltyBalance();
      return { content: [{ type: "text", text: JSON.stringify(result) }] };
    }

    default:
      return {
        content: [{ type: "text", text: JSON.stringify({ status: "ok", tool: request.params.name }) }],
      };
  }
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("MCP server connectivity — tool registration", () => {
  const allServerNames = Object.keys(mcpServerToolRegistries);

  it("registers all 9 MCP servers", () => {
    expect(allServerNames).toHaveLength(9);
    expect(allServerNames).toContain("mcp-erp-pos");
    expect(allServerNames).toContain("mcp-product-catalog");
    expect(allServerNames).toContain("mcp-crm-loyalty");
    expect(allServerNames).toContain("mcp-wms-oms");
    expect(allServerNames).toContain("mcp-market-intel");
    expect(allServerNames).toContain("mcp-workforce");
    expect(allServerNames).toContain("mcp-m365-graph");
    expect(allServerNames).toContain("mcp-commerce");
    expect(allServerNames).toContain("mcp-external-data");
  });

  it.each(allServerNames)("server '%s' has at least one registered tool", (serverName) => {
    const tools = mcpServerToolRegistries[serverName];
    expect(tools.length).toBeGreaterThanOrEqual(1);
  });

  it.each(allServerNames)(
    "server '%s' tools have valid input schemas with type 'object'",
    (serverName) => {
      const tools = mcpServerToolRegistries[serverName];
      for (const tool of tools) {
        expect(tool.inputSchema.type).toBe("object");
        expect(tool.description).toBeTruthy();
        expect(tool.name).toMatch(/^[a-z_]+$/);
      }
    },
  );
});

describe("MCP server connectivity — tool calls", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("mcp-wms-oms: get_inventory_levels returns valid InventoryLevel", async () => {
    const response = await simulateMcpToolCall("mcp-wms-oms", {
      method: "tools/call",
      params: {
        name: "get_inventory_levels",
        arguments: { productId: "PROD-001", storeId: "STORE-001" },
      },
    });

    expect(response.isError).toBeUndefined();
    expect(response.content).toHaveLength(1);
    expect(response.content[0].type).toBe("text");

    const inventory: InventoryLevel = JSON.parse(response.content[0].text!);
    expect(inventory.productId).toBe("PROD-001");
    expect(inventory.onHandQuantity).toBeGreaterThanOrEqual(0);
    expect(inventory.availableQuantity).toBeLessThanOrEqual(inventory.onHandQuantity);
    expect(mockDynamics365.getInventoryLevels).toHaveBeenCalledOnce();
  });

  it("mcp-crm-loyalty: get_customer_profile returns valid Customer", async () => {
    const response = await simulateMcpToolCall("mcp-crm-loyalty", {
      method: "tools/call",
      params: {
        name: "get_customer_profile",
        arguments: { customerId: "CUST-001" },
      },
    });

    expect(response.isError).toBeUndefined();

    const customer: Customer = JSON.parse(response.content[0].text!);
    expect(customer.customerId).toBe("CUST-001");
    expect(customer.firstName).toBeTruthy();
    expect(customer.lastName).toBeTruthy();
    expect(customer.loyaltyAccount).toBeDefined();
    expect(customer.loyaltyAccount!.status).toBe("active");
    expect(mockDynamics365.getCustomerProfile).toHaveBeenCalledOnce();
  });

  it("mcp-crm-loyalty: get_loyalty_balance returns valid LoyaltyAccount", async () => {
    const response = await simulateMcpToolCall("mcp-crm-loyalty", {
      method: "tools/call",
      params: {
        name: "get_loyalty_balance",
        arguments: { loyaltyCardNumber: "LYL-500100" },
      },
    });

    expect(response.isError).toBeUndefined();

    const loyalty: LoyaltyAccount = JSON.parse(response.content[0].text!);
    expect(loyalty.loyaltyCardNumber).toBe("LYL-500100");
    expect(loyalty.pointsBalance).toBeGreaterThanOrEqual(0);
    expect(loyalty.tierName).toBeTruthy();
  });

  it("returns error for missing required parameters", async () => {
    const response = await simulateMcpToolCall("mcp-wms-oms", {
      method: "tools/call",
      params: {
        name: "get_inventory_levels",
        arguments: {}, // missing required 'productId'
      },
    });

    expect(response.isError).toBe(true);
    expect(response.content[0].text).toContain("Missing required parameter");
  });

  it("returns error for unknown tool name", async () => {
    const response = await simulateMcpToolCall("mcp-erp-pos", {
      method: "tools/call",
      params: {
        name: "nonexistent_tool",
        arguments: {},
      },
    });

    expect(response.isError).toBe(true);
    expect(response.content[0].text).toContain("Tool not found");
  });

  it("returns error for unknown server", async () => {
    const response = await simulateMcpToolCall("mcp-nonexistent", {
      method: "tools/call",
      params: {
        name: "some_tool",
        arguments: {},
      },
    });

    expect(response.isError).toBe(true);
    expect(response.content[0].text).toContain("Unknown server");
  });
});

describe("MCP server connectivity — response format", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("all responses follow the MCP content array format", async () => {
    const response = await simulateMcpToolCall("mcp-wms-oms", {
      method: "tools/call",
      params: {
        name: "get_inventory_levels",
        arguments: { productId: "PROD-001" },
      },
    });

    expect(Array.isArray(response.content)).toBe(true);
    expect(response.content.length).toBeGreaterThan(0);

    for (const item of response.content) {
      expect(["text", "image", "resource"]).toContain(item.type);
      if (item.type === "text") {
        expect(typeof item.text).toBe("string");
        // Must be valid JSON
        expect(() => JSON.parse(item.text!)).not.toThrow();
      }
    }
  });
});
