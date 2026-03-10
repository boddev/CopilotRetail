/**
 * Dynamic pricing engine.
 *
 * Supports multiple pricing strategies:
 *   - Price elasticity calculation
 *   - Markdown optimisation (time-based clearance)
 *   - Competitor-based pricing adjustments
 */

import { Product } from "@copilot-retail/shared-types";
import { DEFAULT_ELASTICITY, MIN_MARGIN_PERCENT, MARKDOWN_CADENCE_DAYS } from "../config";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface PriceElasticityResult {
  productId: string;
  currentPrice: number;
  elasticity: number;
  optimalPrice: number;
  expectedDemandChange: number; // percentage
  expectedRevenueChange: number; // percentage
}

export interface MarkdownSchedule {
  productId: string;
  currentPrice: number;
  steps: MarkdownStep[];
  projectedSellThrough: number; // percentage
  projectedRevenue: number;
}

export interface MarkdownStep {
  week: number;
  price: number;
  discountPercent: number;
  expectedUnitsSold: number;
}

export interface CompetitorPrice {
  competitorName: string;
  price: number;
  url?: string;
  lastChecked: string;
}

export interface CompetitorPricingResult {
  productId: string;
  ourPrice: number;
  competitorPrices: CompetitorPrice[];
  averageCompetitorPrice: number;
  pricePosition: "below" | "at" | "above";
  recommendedPrice: number;
  reasoning: string;
}

export interface PriceRecommendation {
  productId: string;
  currentPrice: number;
  recommendedPrice: number;
  strategy: "elasticity" | "markdown" | "competitor" | "margin-floor";
  confidence: number;
  reasoning: string;
  projectedImpact: {
    revenueChange: number;
    marginChange: number;
    demandChange: number;
  };
}

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

/**
 * Calculate price elasticity for a product.
 *
 * TODO: Replace with econometric model trained on historical sales data.
 */
export async function calculateElasticity(
  product: Product,
  historicalPricePoints?: { price: number; unitsSold: number }[],
): Promise<PriceElasticityResult> {
  // TODO: Fit log-log regression on historical price/quantity data
  const elasticity = DEFAULT_ELASTICITY;
  const currentPrice = product.basePrice;
  const optimalPrice = currentPrice * (1 + 1 / elasticity);

  return {
    productId: product.productId,
    currentPrice,
    elasticity,
    optimalPrice: Math.round(optimalPrice * 100) / 100,
    expectedDemandChange:
      Math.round(((optimalPrice - currentPrice) / currentPrice) * elasticity * 100 * 100) / 100,
    expectedRevenueChange:
      Math.round(((optimalPrice - currentPrice) / currentPrice) * (1 + elasticity) * 100 * 100) /
      100,
  };
}

/**
 * Generate an optimised markdown schedule for clearance.
 *
 * TODO: Implement dynamic programming optimisation over sell-through targets.
 */
export async function optimiseMarkdown(
  product: Product,
  targetSellThroughPercent: number,
  weeksAvailable: number,
): Promise<MarkdownSchedule> {
  const steps: MarkdownStep[] = [];
  let remainingUnits = 100; // TODO: Get actual inventory count
  let totalRevenue = 0;

  for (let week = 1; week <= weeksAvailable; week++) {
    const discountPercent = Math.min(week * 10, 70);
    const price = Math.max(
      product.basePrice * (1 - discountPercent / 100),
      product.costPrice * (1 + MIN_MARGIN_PERCENT),
    );
    // TODO: Use demand model to estimate units sold at each price point
    const unitsSold = Math.round(remainingUnits * 0.2);

    steps.push({
      week,
      price: Math.round(price * 100) / 100,
      discountPercent,
      expectedUnitsSold: unitsSold,
    });

    totalRevenue += unitsSold * price;
    remainingUnits -= unitsSold;
    if (remainingUnits <= 0) break;
  }

  const initialUnits = 100;
  return {
    productId: product.productId,
    currentPrice: product.basePrice,
    steps,
    projectedSellThrough:
      Math.round(((initialUnits - Math.max(remainingUnits, 0)) / initialUnits) * 100 * 100) / 100,
    projectedRevenue: Math.round(totalRevenue * 100) / 100,
  };
}

/**
 * Analyse competitor pricing and recommend adjustments.
 *
 * TODO: Integrate with competitor price scraping service or MCP server.
 */
export async function analyseCompetitorPricing(
  product: Product,
  competitorPrices: CompetitorPrice[],
): Promise<CompetitorPricingResult> {
  const avgCompetitor =
    competitorPrices.length > 0
      ? competitorPrices.reduce((sum, cp) => sum + cp.price, 0) / competitorPrices.length
      : product.basePrice;

  const diff = product.basePrice - avgCompetitor;
  const tolerance = avgCompetitor * 0.05;
  const position: CompetitorPricingResult["pricePosition"] =
    diff < -tolerance ? "below" : diff > tolerance ? "above" : "at";

  // Ensure we don't go below margin floor
  const marginFloorPrice = product.costPrice * (1 + MIN_MARGIN_PERCENT);
  const recommendedPrice = Math.max(
    Math.round(avgCompetitor * 0.98 * 100) / 100,
    marginFloorPrice,
  );

  return {
    productId: product.productId,
    ourPrice: product.basePrice,
    competitorPrices,
    averageCompetitorPrice: Math.round(avgCompetitor * 100) / 100,
    pricePosition: position,
    recommendedPrice,
    reasoning:
      position === "above"
        ? "Our price is above competitors. Consider reducing to match or undercut."
        : position === "below"
          ? "Our price is below competitors. There may be room to increase margin."
          : "Our price is competitive with the market.",
  };
}

/**
 * Generate an overall price recommendation combining multiple strategies.
 *
 * TODO: Weight strategies based on product lifecycle stage and business rules.
 */
export async function recommendPrice(
  product: Product,
): Promise<PriceRecommendation> {
  const elasticityResult = await calculateElasticity(product);

  return {
    productId: product.productId,
    currentPrice: product.basePrice,
    recommendedPrice: elasticityResult.optimalPrice,
    strategy: "elasticity",
    confidence: 0.5, // Low confidence for stub implementation
    reasoning: "Based on estimated price elasticity. Confidence is low without historical data.",
    projectedImpact: {
      revenueChange: elasticityResult.expectedRevenueChange,
      marginChange: 0, // TODO: Calculate margin impact
      demandChange: elasticityResult.expectedDemandChange,
    },
  };
}
