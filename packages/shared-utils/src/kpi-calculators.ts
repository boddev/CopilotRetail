import type { KPIValue } from "@copilot-retail/shared-types";
import { formatCurrency, formatPercent, formatNumber } from "./formatters.js";

/**
 * Sell-through rate: units sold / (units sold + units on hand).
 */
export function calcSellThrough(unitsSold: number, unitsOnHand: number): KPIValue {
  const total = unitsSold + unitsOnHand;
  const value = total === 0 ? 0 : unitsSold / total;
  return {
    name: "Sell-Through Rate",
    value,
    formattedValue: formatPercent(value),
    unit: "percent",
  };
}

/**
 * Gross margin: (revenue - COGS) / revenue.
 */
export function calcGrossMargin(revenue: number, costOfGoods: number): KPIValue {
  const value = revenue === 0 ? 0 : (revenue - costOfGoods) / revenue;
  return {
    name: "Gross Margin",
    value,
    formattedValue: formatPercent(value),
    unit: "percent",
  };
}

/**
 * Inventory turnover: COGS / average inventory value.
 */
export function calcInventoryTurnover(costOfGoods: number, averageInventoryValue: number): KPIValue {
  const value = averageInventoryValue === 0 ? 0 : costOfGoods / averageInventoryValue;
  return {
    name: "Inventory Turnover",
    value,
    formattedValue: formatNumber(value, 1),
    unit: "ratio",
  };
}

/**
 * Sales per square foot: total sales / selling square footage.
 */
export function calcSalesPerSqFt(totalSales: number, squareFootage: number): KPIValue {
  const value = squareFootage === 0 ? 0 : totalSales / squareFootage;
  return {
    name: "Sales per Sq Ft",
    value,
    formattedValue: formatCurrency(value),
    unit: "currency",
  };
}

/**
 * Conversion rate: transactions / footfall (traffic).
 */
export function calcConversionRate(transactions: number, footfall: number): KPIValue {
  const value = footfall === 0 ? 0 : transactions / footfall;
  return {
    name: "Conversion Rate",
    value,
    formattedValue: formatPercent(value),
    unit: "percent",
  };
}

/**
 * Average transaction value: total sales / number of transactions.
 */
export function calcAverageTransactionValue(totalSales: number, transactions: number): KPIValue {
  const value = transactions === 0 ? 0 : totalSales / transactions;
  return {
    name: "Average Transaction Value",
    value,
    formattedValue: formatCurrency(value),
    unit: "currency",
  };
}
