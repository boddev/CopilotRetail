import type { KPIValue } from "@copilot-retail/shared-types";

/**
 * Format a number as USD currency (e.g., "$1,234.56").
 */
export function formatCurrency(value: number, currencyCode = "USD", locale = "en-US"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format a decimal as a percentage string (e.g., 0.4523 -> "45.23%").
 */
export function formatPercent(value: number, decimals = 2, locale = "en-US"): string {
  return new Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Format an ISO-8601 date string for display (e.g., "Mar 5, 2026").
 */
export function formatDate(isoDate: string, locale = "en-US", options?: Intl.DateTimeFormatOptions): string {
  const defaults: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };
  return new Date(isoDate).toLocaleDateString(locale, options ?? defaults);
}

/**
 * Format a plain number with optional decimal places (e.g., 1234.5 -> "1,234.5").
 */
export function formatNumber(value: number, decimals = 0, locale = "en-US"): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Render a KPIValue's numeric value using the appropriate formatter based on its unit.
 */
export function formatKPI(kpi: KPIValue, currencyCode = "USD"): string {
  switch (kpi.unit) {
    case "currency":
      return formatCurrency(kpi.value, currencyCode);
    case "percent":
      return formatPercent(kpi.value);
    case "ratio":
      return formatNumber(kpi.value, 1);
    case "number":
      return formatNumber(kpi.value);
    default:
      return String(kpi.value);
  }
}
