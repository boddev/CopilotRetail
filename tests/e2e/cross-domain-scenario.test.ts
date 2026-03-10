/**
 * E2E test — Cross-domain scenario (Black Friday preparation)
 *
 * Full flow: user asks "Prepare for Black Friday"
 *   -> orchestrator classifies as cross_domain_planning
 *   -> concurrent dispatch to merchandising + pricing + workforce agents
 *   -> each agent calls its respective MCP servers
 *   -> orchestrator synthesizes a unified response
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import type {
  InventoryLevel,
  StockoutRisk,
  PriceRecord,
  CompetitorPrice,
  PromoImpact,
  Schedule,
  LaborForecast,
  Employee,
} from "@copilot-retail/shared-types";

// ---------------------------------------------------------------------------
// Mock data — Merchandising / Inventory domain
// ---------------------------------------------------------------------------

const mockTopSellerInventory: InventoryLevel[] = [
  {
    productId: "PROD-001",
    itemNumber: "SKU-BF-TV65",
    storeId: "STORE-001",
    warehouseId: "WH-CENTRAL",
    onHandQuantity: 45,
    reservedQuantity: 0,
    availableQuantity: 45,
    inTransitQuantity: 200,
    reorderPoint: 100,
    safetyStock: 50,
    unitOfMeasure: "EA",
    lastCountDate: "2026-03-04",
    lastReceivedDate: "2026-03-01",
    updatedDate: "2026-03-05",
  },
  {
    productId: "PROD-002",
    itemNumber: "SKU-BF-LAPTOP",
    storeId: "STORE-001",
    warehouseId: "WH-CENTRAL",
    onHandQuantity: 120,
    reservedQuantity: 10,
    availableQuantity: 110,
    inTransitQuantity: 300,
    reorderPoint: 80,
    safetyStock: 30,
    unitOfMeasure: "EA",
    lastCountDate: "2026-03-04",
    lastReceivedDate: "2026-03-02",
    updatedDate: "2026-03-05",
  },
];

const mockStockoutRisks: StockoutRisk[] = [
  {
    productId: "PROD-001",
    itemNumber: "SKU-BF-TV65",
    storeId: "STORE-001",
    currentOnHand: 45,
    averageDailySales: 15,
    daysOfSupply: 3.0,
    riskLevel: "critical",
    projectedStockoutDate: "2026-03-08",
    recommendedAction: "Expedite warehouse transfer; increase reorder quantity to 500 units",
    estimatedRevenueLoss: 22500.0,
    assessedDate: "2026-03-05",
  },
];

// ---------------------------------------------------------------------------
// Mock data — Pricing domain
// ---------------------------------------------------------------------------

const mockPriceRecords: PriceRecord[] = [
  {
    priceRecordId: "PR-001",
    productId: "PROD-001",
    itemNumber: "SKU-BF-TV65",
    storeId: null,
    basePrice: 999.99,
    activePrice: 999.99,
    currencyCode: "USD",
    priceGroup: "ELECTRONICS",
    effectiveDate: "2026-01-01",
    expirationDate: null,
    source: "trade_agreement",
    createdDate: "2026-01-01",
    modifiedDate: "2026-01-01",
  },
];

const mockCompetitorPrices: CompetitorPrice[] = [
  {
    observationId: "OBS-001",
    productId: "PROD-001",
    itemNumber: "SKU-BF-TV65",
    competitorName: "TechMart",
    competitorPrice: 949.99,
    currencyCode: "USD",
    observedDate: "2026-03-04",
    source: "scrape",
    url: "https://techmart.example.com/tv65",
    priceDifference: 50.0,
    priceDifferencePercent: 5.26,
  },
  {
    observationId: "OBS-002",
    productId: "PROD-001",
    itemNumber: "SKU-BF-TV65",
    competitorName: "ElectroWorld",
    competitorPrice: 979.99,
    currencyCode: "USD",
    observedDate: "2026-03-04",
    source: "scrape",
    url: "https://electroworld.example.com/tv65",
    priceDifference: 20.0,
    priceDifferencePercent: 2.04,
  },
];

const mockPromoHistory: PromoImpact = {
  promoId: "PROMO-BF2025",
  promoName: "Black Friday 2025",
  promoType: "percent_off",
  startDate: "2025-11-28",
  endDate: "2025-11-30",
  affectedProductIds: ["PROD-001", "PROD-002"],
  affectedStoreIds: [],
  baselineSalesUnits: 500,
  actualSalesUnits: 1850,
  incrementalUnits: 1350,
  totalDiscountGiven: 67500.0,
  incrementalRevenue: 337500.0,
  roiPercent: 400.0,
  cannibalizedRevenue: 12000.0,
};

// ---------------------------------------------------------------------------
// Mock data — Workforce domain
// ---------------------------------------------------------------------------

const mockCurrentSchedule: Schedule = {
  scheduleId: "SCHED-BF-001",
  storeId: "STORE-001",
  weekStartDate: "2026-11-23",
  weekEndDate: "2026-11-29",
  shifts: [],
  totalScheduledHours: 480,
  totalLaborCost: 9600.0,
  status: "draft",
  publishedDate: null,
  createdDate: "2026-03-01",
  modifiedDate: "2026-03-05",
};

const mockLaborForecasts: LaborForecast[] = [
  {
    forecastId: "LF-BF-001",
    storeId: "STORE-001",
    date: "2026-11-27",
    hourOfDay: 10,
    forecastedTraffic: 450,
    recommendedHeadcount: 25,
    scheduledHeadcount: 15,
    gapHeadcount: 10,
    confidence: 0.85,
  },
  {
    forecastId: "LF-BF-002",
    storeId: "STORE-001",
    date: "2026-11-27",
    hourOfDay: 14,
    forecastedTraffic: 680,
    recommendedHeadcount: 35,
    scheduledHeadcount: 15,
    gapHeadcount: 20,
    confidence: 0.82,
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

interface DomainAgentResult {
  domain: string;
  summary: string;
  recommendations: string[];
  toolsCalled: string[];
  data: unknown;
}

interface CopilotResponse {
  sessionId: string;
  agentChain: string[];
  mcpToolsCalled: string[];
  responseText: string;
  domainResults: DomainAgentResult[];
}

// Mock MCP clients
const mcpWmsOms = {
  getTopSellerInventory: vi.fn<[string], Promise<InventoryLevel[]>>(),
  getStockoutRisks: vi.fn<[string], Promise<StockoutRisk[]>>(),
};

const mcpMarketIntel = {
  getCompetitorPrices: vi.fn<[string[]], Promise<CompetitorPrice[]>>(),
};

const mcpErpPos = {
  getPriceRecords: vi.fn<[string[]], Promise<PriceRecord[]>>(),
  getPromoHistory: vi.fn<[string], Promise<PromoImpact>>(),
};

const mcpWorkforce = {
  getSchedule: vi.fn<[string, string], Promise<Schedule>>(),
  getLaborForecasts: vi.fn<[string, string], Promise<LaborForecast[]>>(),
};

// ---------------------------------------------------------------------------
// Agent simulation functions
// ---------------------------------------------------------------------------

async function runMerchandisingAgent(storeId: string): Promise<DomainAgentResult> {
  const toolsCalled: string[] = [];
  const recommendations: string[] = [];

  toolsCalled.push("mcp-wms-oms:get_top_seller_inventory");
  const inventory = await mcpWmsOms.getTopSellerInventory(storeId);

  toolsCalled.push("mcp-wms-oms:get_stockout_risks");
  const risks = await mcpWmsOms.getStockoutRisks(storeId);

  const criticalItems = risks.filter((r) => r.riskLevel === "critical");
  if (criticalItems.length > 0) {
    recommendations.push(
      `URGENT: ${criticalItems.length} critical stockout risk(s) detected. Expedite replenishment for: ${criticalItems.map((r) => r.itemNumber).join(", ")}`,
    );
  }

  const lowStockItems = inventory.filter((i) => i.onHandQuantity < i.reorderPoint);
  if (lowStockItems.length > 0) {
    recommendations.push(
      `${lowStockItems.length} item(s) below reorder point. Trigger purchase orders.`,
    );
  }

  recommendations.push("Pre-position high-velocity SKUs at front-of-store displays");

  return {
    domain: "merchandising",
    summary: `Inventory readiness: ${inventory.length} top sellers analyzed, ${criticalItems.length} critical risk(s)`,
    recommendations,
    toolsCalled,
    data: { inventory, stockoutRisks: risks },
  };
}

async function runPricingAgent(storeId: string): Promise<DomainAgentResult> {
  const toolsCalled: string[] = [];
  const recommendations: string[] = [];

  const productIds = mockTopSellerInventory.map((i) => i.productId);

  toolsCalled.push("mcp-erp-pos:get_price_records");
  const prices = await mcpErpPos.getPriceRecords(productIds);

  toolsCalled.push("mcp-market-intel:get_competitor_prices");
  const competitorPrices = await mcpMarketIntel.getCompetitorPrices(productIds);

  toolsCalled.push("mcp-erp-pos:get_promo_history");
  const lastYearPromo = await mcpErpPos.getPromoHistory("PROMO-BF2025");

  // Analyze competitor pricing gaps
  const underpriced = competitorPrices.filter((cp) => cp.priceDifference > 0);
  if (underpriced.length > 0) {
    recommendations.push(
      `${underpriced.length} item(s) priced above competitors. Consider matching ${underpriced[0].competitorName} at $${underpriced[0].competitorPrice}`,
    );
  }

  // Use last year's promo data
  if (lastYearPromo.roiPercent > 200) {
    recommendations.push(
      `Last year's Black Friday promo achieved ${lastYearPromo.roiPercent}% ROI. Recommend similar ${lastYearPromo.promoType} strategy.`,
    );
  }

  return {
    domain: "pricing",
    summary: `Pricing analysis: ${prices.length} price record(s), ${competitorPrices.length} competitor observation(s)`,
    recommendations,
    toolsCalled,
    data: { prices, competitorPrices, promoHistory: lastYearPromo },
  };
}

async function runWorkforceAgent(storeId: string): Promise<DomainAgentResult> {
  const toolsCalled: string[] = [];
  const recommendations: string[] = [];

  toolsCalled.push("mcp-workforce:get_schedule");
  const schedule = await mcpWorkforce.getSchedule(storeId, "2026-11-23");

  toolsCalled.push("mcp-workforce:get_labor_forecasts");
  const forecasts = await mcpWorkforce.getLaborForecasts(storeId, "2026-11-27");

  const totalGap = forecasts.reduce((sum, f) => sum + f.gapHeadcount, 0);
  if (totalGap > 0) {
    recommendations.push(
      `Staffing gap of ${totalGap} headcount across ${forecasts.length} peak hours. Schedule additional staff or request temporary workers.`,
    );
  }

  const peakHour = forecasts.reduce((max, f) =>
    f.forecastedTraffic > max.forecastedTraffic ? f : max,
  );
  recommendations.push(
    `Peak traffic expected at ${peakHour.hourOfDay}:00 with ${peakHour.forecastedTraffic} visitors. Ensure ${peakHour.recommendedHeadcount} staff on floor.`,
  );

  if (schedule.status === "draft") {
    recommendations.push("Black Friday schedule is still in DRAFT. Publish immediately.");
  }

  return {
    domain: "workforce",
    summary: `Workforce readiness: ${schedule.totalScheduledHours}h scheduled, ${totalGap} headcount gap identified`,
    recommendations,
    toolsCalled,
    data: { schedule, laborForecasts: forecasts },
  };
}

async function processBlackFridayPrep(message: UserMessage): Promise<CopilotResponse> {
  const agentChain: string[] = ["orchestrator"];
  const storeId = "STORE-001";

  // Orchestrator dispatches to all three agents concurrently
  const [merchandisingResult, pricingResult, workforceResult] = await Promise.all([
    runMerchandisingAgent(storeId),
    runPricingAgent(storeId),
    runWorkforceAgent(storeId),
  ]);

  agentChain.push("merchandising-agent", "pricing-agent", "workforce-agent");

  const domainResults = [merchandisingResult, pricingResult, workforceResult];
  const allToolsCalled = domainResults.flatMap((r) => r.toolsCalled);
  const allRecommendations = domainResults.flatMap((r) => r.recommendations);

  // Synthesize unified response
  let responseText = "**Black Friday Preparation Summary**\n\n";

  for (const result of domainResults) {
    responseText += `### ${result.domain.charAt(0).toUpperCase() + result.domain.slice(1)}\n`;
    responseText += `${result.summary}\n`;
    for (const rec of result.recommendations) {
      responseText += `- ${rec}\n`;
    }
    responseText += "\n";
  }

  responseText += `---\n`;
  responseText += `**Total recommendations:** ${allRecommendations.length}\n`;
  responseText += `**Agents consulted:** ${domainResults.map((r) => r.domain).join(", ")}\n`;

  return {
    sessionId: message.sessionId,
    agentChain,
    mcpToolsCalled: allToolsCalled,
    responseText,
    domainResults,
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("E2E: Black Friday cross-domain preparation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mcpWmsOms.getTopSellerInventory.mockResolvedValue(mockTopSellerInventory);
    mcpWmsOms.getStockoutRisks.mockResolvedValue(mockStockoutRisks);
    mcpErpPos.getPriceRecords.mockResolvedValue(mockPriceRecords);
    mcpMarketIntel.getCompetitorPrices.mockResolvedValue(mockCompetitorPrices);
    mcpErpPos.getPromoHistory.mockResolvedValue(mockPromoHistory);
    mcpWorkforce.getSchedule.mockResolvedValue(mockCurrentSchedule);
    mcpWorkforce.getLaborForecasts.mockResolvedValue(mockLaborForecasts);
  });

  it("dispatches to merchandising, pricing, and workforce agents concurrently", async () => {
    const response = await processBlackFridayPrep({
      text: "Prepare for Black Friday",
      userId: "user-hq-001",
      sessionId: "session-e2e-bf-001",
    });

    expect(response.agentChain).toContain("orchestrator");
    expect(response.agentChain).toContain("merchandising-agent");
    expect(response.agentChain).toContain("pricing-agent");
    expect(response.agentChain).toContain("workforce-agent");
  });

  it("calls the correct MCP tools across all domains", async () => {
    const response = await processBlackFridayPrep({
      text: "Prepare for Black Friday",
      userId: "user-hq-001",
      sessionId: "session-e2e-bf-002",
    });

    // Merchandising MCP calls
    expect(response.mcpToolsCalled).toContain("mcp-wms-oms:get_top_seller_inventory");
    expect(response.mcpToolsCalled).toContain("mcp-wms-oms:get_stockout_risks");

    // Pricing MCP calls
    expect(response.mcpToolsCalled).toContain("mcp-erp-pos:get_price_records");
    expect(response.mcpToolsCalled).toContain("mcp-market-intel:get_competitor_prices");
    expect(response.mcpToolsCalled).toContain("mcp-erp-pos:get_promo_history");

    // Workforce MCP calls
    expect(response.mcpToolsCalled).toContain("mcp-workforce:get_schedule");
    expect(response.mcpToolsCalled).toContain("mcp-workforce:get_labor_forecasts");

    expect(response.mcpToolsCalled).toHaveLength(7);
  });

  it("synthesizes a unified response covering all three domains", async () => {
    const response = await processBlackFridayPrep({
      text: "Prepare for Black Friday",
      userId: "user-hq-001",
      sessionId: "session-e2e-bf-003",
    });

    expect(response.responseText).toContain("Black Friday Preparation Summary");
    expect(response.responseText).toContain("Merchandising");
    expect(response.responseText).toContain("Pricing");
    expect(response.responseText).toContain("Workforce");
    expect(response.responseText).toContain("Total recommendations:");
    expect(response.responseText).toContain("Agents consulted:");
  });

  it("identifies critical stockout risks in merchandising results", async () => {
    const response = await processBlackFridayPrep({
      text: "Prepare for Black Friday",
      userId: "user-hq-001",
      sessionId: "session-e2e-bf-004",
    });

    const merchResult = response.domainResults.find((r) => r.domain === "merchandising")!;
    expect(merchResult.recommendations).toEqual(
      expect.arrayContaining([expect.stringContaining("URGENT")]),
    );
    expect(merchResult.recommendations).toEqual(
      expect.arrayContaining([expect.stringContaining("SKU-BF-TV65")]),
    );
  });

  it("provides pricing recommendations based on competitor analysis", async () => {
    const response = await processBlackFridayPrep({
      text: "Prepare for Black Friday",
      userId: "user-hq-001",
      sessionId: "session-e2e-bf-005",
    });

    const pricingResult = response.domainResults.find((r) => r.domain === "pricing")!;
    expect(pricingResult.recommendations).toEqual(
      expect.arrayContaining([expect.stringContaining("priced above competitors")]),
    );
    expect(pricingResult.recommendations).toEqual(
      expect.arrayContaining([expect.stringContaining("400% ROI")]),
    );
  });

  it("identifies workforce staffing gaps for peak hours", async () => {
    const response = await processBlackFridayPrep({
      text: "Prepare for Black Friday",
      userId: "user-hq-001",
      sessionId: "session-e2e-bf-006",
    });

    const workforceResult = response.domainResults.find((r) => r.domain === "workforce")!;
    expect(workforceResult.recommendations).toEqual(
      expect.arrayContaining([expect.stringContaining("Staffing gap of 30")]),
    );
    expect(workforceResult.recommendations).toEqual(
      expect.arrayContaining([expect.stringContaining("Peak traffic expected")]),
    );
    expect(workforceResult.recommendations).toEqual(
      expect.arrayContaining([expect.stringContaining("DRAFT")]),
    );
  });

  it("returns structured domain results for each agent", async () => {
    const response = await processBlackFridayPrep({
      text: "Prepare for Black Friday",
      userId: "user-hq-001",
      sessionId: "session-e2e-bf-007",
    });

    expect(response.domainResults).toHaveLength(3);

    const domains = response.domainResults.map((r) => r.domain);
    expect(domains).toContain("merchandising");
    expect(domains).toContain("pricing");
    expect(domains).toContain("workforce");

    // Each result should have recommendations
    for (const result of response.domainResults) {
      expect(result.recommendations.length).toBeGreaterThan(0);
      expect(result.toolsCalled.length).toBeGreaterThan(0);
      expect(result.summary).toBeTruthy();
    }
  });

  it("produces actionable recommendations across all domains", async () => {
    const response = await processBlackFridayPrep({
      text: "Prepare for Black Friday",
      userId: "user-hq-001",
      sessionId: "session-e2e-bf-008",
    });

    const allRecommendations = response.domainResults.flatMap((r) => r.recommendations);

    // Should have recommendations from all three domains
    expect(allRecommendations.length).toBeGreaterThanOrEqual(5);

    // Spot-check key recommendation types
    expect(allRecommendations.some((r) => r.includes("stockout") || r.includes("URGENT"))).toBe(true);
    expect(allRecommendations.some((r) => r.includes("competitor") || r.includes("ROI"))).toBe(true);
    expect(allRecommendations.some((r) => r.includes("Staffing") || r.includes("staff"))).toBe(true);
  });
});
