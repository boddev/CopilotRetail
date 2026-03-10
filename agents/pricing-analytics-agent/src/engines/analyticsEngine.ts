/**
 * Sales analytics engine.
 *
 * Provides:
 *   - Sales aggregation and reporting
 *   - Margin calculations
 *   - Trend detection (basic time-series analysis)
 */

import { DateRange, KPIValue } from "@copilot-retail/shared-types";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SalesSummary {
  periodStart: string;
  periodEnd: string;
  totalRevenue: number;
  totalCost: number;
  grossMargin: number;
  grossMarginPercent: number;
  totalUnits: number;
  transactionCount: number;
  averageTransactionValue: number;
  topCategories: CategorySales[];
}

export interface CategorySales {
  categoryId: string;
  categoryName: string;
  revenue: number;
  units: number;
  marginPercent: number;
}

export interface MarginReport {
  productId: string;
  itemNumber: string;
  productName: string;
  revenue: number;
  cost: number;
  grossMargin: number;
  grossMarginPercent: number;
  contributionMargin: number;
  contributionMarginPercent: number;
}

export interface TrendPoint {
  date: string;
  value: number;
}

export interface TrendAnalysis {
  metricName: string;
  period: DateRange;
  dataPoints: TrendPoint[];
  trendDirection: "up" | "down" | "flat";
  percentChange: number;
  movingAverage: number;
  seasonalityDetected: boolean;
  forecast?: TrendPoint[];
}

export interface SalesDashboard {
  generatedAt: string;
  period: DateRange;
  kpis: KPIValue[];
  salesSummary: SalesSummary;
  trends: TrendAnalysis[];
}

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

/**
 * Generate a sales summary for a given period.
 *
 * TODO: Query sales data from D365 Commerce via MCP server.
 */
export async function getSalesSummary(
  period: DateRange,
  storeId?: string,
): Promise<SalesSummary> {
  // TODO: Replace with real data query
  return {
    periodStart: period.from,
    periodEnd: period.to,
    totalRevenue: 0,
    totalCost: 0,
    grossMargin: 0,
    grossMarginPercent: 0,
    totalUnits: 0,
    transactionCount: 0,
    averageTransactionValue: 0,
    topCategories: [],
  };
}

/**
 * Calculate margin report for a set of products.
 *
 * TODO: Pull cost and revenue data, compute gross and contribution margins.
 */
export async function getMarginReport(
  period: DateRange,
  productIds?: string[],
): Promise<MarginReport[]> {
  // TODO: Query product-level sales and cost data
  return [];
}

/**
 * Detect trends in a time series of sales data.
 *
 * TODO: Implement moving average, linear regression, and basic seasonality
 * detection (e.g., STL decomposition).
 */
export async function detectTrend(
  metricName: string,
  dataPoints: TrendPoint[],
): Promise<TrendAnalysis> {
  if (dataPoints.length < 2) {
    return {
      metricName,
      period: {
        from: dataPoints[0]?.date ?? "",
        to: dataPoints[dataPoints.length - 1]?.date ?? "",
      },
      dataPoints,
      trendDirection: "flat",
      percentChange: 0,
      movingAverage: dataPoints[0]?.value ?? 0,
      seasonalityDetected: false,
    };
  }

  const firstValue = dataPoints[0].value;
  const lastValue = dataPoints[dataPoints.length - 1].value;
  const percentChange =
    firstValue !== 0
      ? Math.round(((lastValue - firstValue) / firstValue) * 100 * 100) / 100
      : 0;

  const avg =
    dataPoints.reduce((sum, dp) => sum + dp.value, 0) / dataPoints.length;

  const direction: TrendAnalysis["trendDirection"] =
    percentChange > 2 ? "up" : percentChange < -2 ? "down" : "flat";

  return {
    metricName,
    period: {
      from: dataPoints[0].date,
      to: dataPoints[dataPoints.length - 1].date,
    },
    dataPoints,
    trendDirection: direction,
    percentChange,
    movingAverage: Math.round(avg * 100) / 100,
    seasonalityDetected: false, // TODO: Implement seasonality detection
  };
}

/**
 * Build a full sales dashboard with KPIs, summary, and trends.
 *
 * TODO: Orchestrate multiple data queries and return a composite view.
 */
export async function buildSalesDashboard(
  period: DateRange,
  storeId?: string,
): Promise<SalesDashboard> {
  const salesSummary = await getSalesSummary(period, storeId);

  return {
    generatedAt: new Date().toISOString(),
    period,
    kpis: [], // TODO: Compute KPIs from summary data
    salesSummary,
    trends: [], // TODO: Compute trend analyses for key metrics
  };
}
