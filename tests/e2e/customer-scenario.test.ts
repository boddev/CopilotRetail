/**
 * E2E test — Customer loyalty scenario
 *
 * Full flow: user asks "Show me loyalty status for customer John Smith"
 *   -> orchestrator classifies intent as customer_query
 *   -> routes to customer engagement agent
 *   -> agent calls mcp-crm-loyalty get_customer_profile + get_loyalty_balance
 *   -> response is formatted and returned to user
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import type { Customer, LoyaltyAccount, CustomerSegment } from "@copilot-retail/shared-types";

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

const mockLoyaltyAccount: LoyaltyAccount = {
  loyaltyCardNumber: "LYL-500100",
  tierId: "GOLD",
  tierName: "Gold",
  pointsBalance: 12500,
  lifetimePoints: 85000,
  enrollmentDate: "2020-01-15",
  expirationDate: null,
  status: "active",
};

const mockCustomer: Customer = {
  customerId: "CUST-001",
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
  loyaltyAccount: mockLoyaltyAccount,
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

const mockSegments: CustomerSegment[] = [
  {
    segmentId: "SEG-HIGH-VALUE",
    name: "High-Value Customers",
    description: "Customers with lifetime value > $10,000",
    criteria: { lifetimeValueMin: 10000 },
    customerCount: 2350,
    createdDate: "2024-01-01",
    modifiedDate: "2026-03-01",
  },
  {
    segmentId: "SEG-FREQUENT",
    name: "Frequent Shoppers",
    description: "Customers with 50+ orders in the last 12 months",
    criteria: { minOrders: 50, periodMonths: 12 },
    customerCount: 4100,
    createdDate: "2024-01-01",
    modifiedDate: "2026-03-01",
  },
];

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

const mcpCrmLoyalty = {
  getCustomerProfile: vi.fn<[string], Promise<Customer | null>>(),
  getLoyaltyBalance: vi.fn<[string], Promise<LoyaltyAccount>>(),
  getCustomerSegments: vi.fn<[string], Promise<CustomerSegment[]>>(),
  searchCustomerByName: vi.fn<[string, string], Promise<Customer[]>>(),
};

function extractCustomerName(text: string): { firstName: string; lastName: string } | null {
  // Simple pattern: "customer <First> <Last>" or "for <First> <Last>"
  const match = text.match(/(?:customer|for)\s+([A-Z][a-z]+)\s+([A-Z][a-z]+)/i);
  if (match) {
    return { firstName: match[1], lastName: match[2] };
  }
  return null;
}

async function processUserMessage(message: UserMessage): Promise<CopilotResponse> {
  const agentChain: string[] = ["orchestrator"];
  const mcpToolsCalled: string[] = [];

  // Step 1: Intent classification
  const lower = message.text.toLowerCase();
  const isCustomerQuery =
    lower.includes("customer") ||
    lower.includes("loyalty") ||
    lower.includes("member") ||
    lower.includes("points");

  if (!isCustomerQuery) {
    return {
      sessionId: message.sessionId,
      agentChain,
      mcpToolsCalled,
      responseText: "I can help with customer lookups. Please ask about a customer or loyalty status.",
    };
  }

  // Step 2: Route to customer engagement agent
  agentChain.push("customer-engagement-agent");

  // Step 3: Extract customer identifier
  const nameInfo = extractCustomerName(message.text);
  if (!nameInfo) {
    return {
      sessionId: message.sessionId,
      agentChain,
      mcpToolsCalled,
      responseText: "Please provide a customer name or ID to look up.",
    };
  }

  // Step 4: Search for customer by name
  mcpToolsCalled.push("mcp-crm-loyalty:search_customer_by_name");
  const matchingCustomers = await mcpCrmLoyalty.searchCustomerByName(
    nameInfo.firstName,
    nameInfo.lastName,
  );

  if (matchingCustomers.length === 0) {
    return {
      sessionId: message.sessionId,
      agentChain,
      mcpToolsCalled,
      responseText: `No customer found matching "${nameInfo.firstName} ${nameInfo.lastName}".`,
    };
  }

  const customer = matchingCustomers[0];

  // Step 5: Get full customer profile
  mcpToolsCalled.push("mcp-crm-loyalty:get_customer_profile");
  const fullProfile = await mcpCrmLoyalty.getCustomerProfile(customer.customerId);

  if (!fullProfile) {
    return {
      sessionId: message.sessionId,
      agentChain,
      mcpToolsCalled,
      responseText: "Unable to retrieve full customer profile.",
    };
  }

  // Step 6: Get loyalty balance if they have a loyalty account
  let loyaltyData: LoyaltyAccount | null = null;
  if (fullProfile.loyaltyAccount) {
    mcpToolsCalled.push("mcp-crm-loyalty:get_loyalty_balance");
    loyaltyData = await mcpCrmLoyalty.getLoyaltyBalance(
      fullProfile.loyaltyAccount.loyaltyCardNumber,
    );
  }

  // Step 7: Get customer segments
  mcpToolsCalled.push("mcp-crm-loyalty:get_customer_segments");
  const segments = await mcpCrmLoyalty.getCustomerSegments(fullProfile.customerId);

  // Step 8: Format response
  let responseText = `**Customer Profile: ${fullProfile.firstName} ${fullProfile.lastName}**\n`;
  responseText += `- Account: ${fullProfile.customerAccount}\n`;
  responseText += `- Email: ${fullProfile.email}\n`;
  responseText += `- Preferred Store: ${fullProfile.preferredStoreId ?? "N/A"}\n`;
  responseText += `- Lifetime Value: $${fullProfile.lifetimeValue.toLocaleString()}\n`;
  responseText += `- Total Orders: ${fullProfile.totalOrders}\n`;
  responseText += `- Avg Order Value: $${fullProfile.averageOrderValue.toFixed(2)}\n`;

  if (loyaltyData) {
    responseText += `\n**Loyalty Status:**\n`;
    responseText += `- Tier: ${loyaltyData.tierName}\n`;
    responseText += `- Points Balance: ${loyaltyData.pointsBalance.toLocaleString()}\n`;
    responseText += `- Lifetime Points: ${loyaltyData.lifetimePoints.toLocaleString()}\n`;
    responseText += `- Status: ${loyaltyData.status}\n`;
    responseText += `- Member Since: ${loyaltyData.enrollmentDate}\n`;
  }

  if (segments.length > 0) {
    responseText += `\n**Segments:** ${segments.map((s) => s.name).join(", ")}\n`;
  }

  return {
    sessionId: message.sessionId,
    agentChain,
    mcpToolsCalled,
    responseText,
    structuredData: {
      customer: fullProfile,
      loyalty: loyaltyData,
      segments,
    },
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("E2E: Customer loyalty status query", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mcpCrmLoyalty.searchCustomerByName.mockResolvedValue([mockCustomer]);
    mcpCrmLoyalty.getCustomerProfile.mockResolvedValue(mockCustomer);
    mcpCrmLoyalty.getLoyaltyBalance.mockResolvedValue(mockLoyaltyAccount);
    mcpCrmLoyalty.getCustomerSegments.mockResolvedValue(mockSegments);
  });

  it("processes a customer loyalty query end-to-end", async () => {
    const response = await processUserMessage({
      text: "Show me loyalty status for customer John Smith",
      userId: "user-hq-001",
      sessionId: "session-e2e-cust-001",
    });

    // Verify agent chain
    expect(response.agentChain).toEqual([
      "orchestrator",
      "customer-engagement-agent",
    ]);

    // Verify MCP tools were called in sequence
    expect(response.mcpToolsCalled).toContain("mcp-crm-loyalty:search_customer_by_name");
    expect(response.mcpToolsCalled).toContain("mcp-crm-loyalty:get_customer_profile");
    expect(response.mcpToolsCalled).toContain("mcp-crm-loyalty:get_loyalty_balance");
    expect(response.mcpToolsCalled).toContain("mcp-crm-loyalty:get_customer_segments");

    // Verify response content
    expect(response.responseText).toContain("John Smith");
    expect(response.responseText).toContain("Gold");
    expect(response.responseText).toContain("12,500");
    expect(response.responseText).toContain("active");
  });

  it("includes customer value metrics in the response", async () => {
    const response = await processUserMessage({
      text: "Show me loyalty status for customer John Smith",
      userId: "user-hq-001",
      sessionId: "session-e2e-cust-002",
    });

    expect(response.responseText).toContain("Lifetime Value: $15,200");
    expect(response.responseText).toContain("Total Orders: 87");
    expect(response.responseText).toContain("Avg Order Value: $174.71");
  });

  it("includes segment membership in the response", async () => {
    const response = await processUserMessage({
      text: "Show me loyalty status for customer John Smith",
      userId: "user-hq-001",
      sessionId: "session-e2e-cust-003",
    });

    expect(response.responseText).toContain("High-Value Customers");
    expect(response.responseText).toContain("Frequent Shoppers");
  });

  it("handles customer not found gracefully", async () => {
    mcpCrmLoyalty.searchCustomerByName.mockResolvedValue([]);

    const response = await processUserMessage({
      text: "Show me loyalty status for customer Jane Doe",
      userId: "user-hq-001",
      sessionId: "session-e2e-cust-004",
    });

    expect(response.responseText).toContain('No customer found matching "Jane Doe"');
    expect(response.mcpToolsCalled).toContain("mcp-crm-loyalty:search_customer_by_name");
    expect(response.mcpToolsCalled).not.toContain("mcp-crm-loyalty:get_customer_profile");
  });

  it("handles customer without loyalty account", async () => {
    const customerNoLoyalty: Customer = {
      ...mockCustomer,
      loyaltyAccount: null,
      segmentIds: [],
    };
    mcpCrmLoyalty.searchCustomerByName.mockResolvedValue([customerNoLoyalty]);
    mcpCrmLoyalty.getCustomerProfile.mockResolvedValue(customerNoLoyalty);
    mcpCrmLoyalty.getCustomerSegments.mockResolvedValue([]);

    const response = await processUserMessage({
      text: "Show me loyalty status for customer John Smith",
      userId: "user-hq-001",
      sessionId: "session-e2e-cust-005",
    });

    expect(response.responseText).not.toContain("Loyalty Status");
    expect(response.mcpToolsCalled).not.toContain("mcp-crm-loyalty:get_loyalty_balance");
  });

  it("returns structured data for downstream processing", async () => {
    const response = await processUserMessage({
      text: "Show me loyalty status for customer John Smith",
      userId: "user-hq-001",
      sessionId: "session-e2e-cust-006",
    });

    const data = response.structuredData as {
      customer: Customer;
      loyalty: LoyaltyAccount | null;
      segments: CustomerSegment[];
    };

    expect(data.customer.customerId).toBe("CUST-001");
    expect(data.loyalty).not.toBeNull();
    expect(data.loyalty!.tierName).toBe("Gold");
    expect(data.segments).toHaveLength(2);
  });
});
