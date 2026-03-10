/** Active price record from D365 Commerce price journal / trade agreement. */
export interface PriceRecord {
  priceRecordId: string;
  productId: string;
  itemNumber: string;
  storeId: string | null;          // null = all stores
  basePrice: number;
  activePrice: number;
  currencyCode: string;
  priceGroup: string;
  effectiveDate: string;
  expirationDate: string | null;
  source: "trade_agreement" | "price_journal" | "promotion" | "markdown";
  createdDate: string;
  modifiedDate: string;
}

/** Competitor price observation for price-matching and analysis. */
export interface CompetitorPrice {
  observationId: string;
  productId: string;
  itemNumber: string;
  competitorName: string;
  competitorPrice: number;
  currencyCode: string;
  observedDate: string;
  source: "manual" | "scrape" | "third_party";
  url: string | null;
  priceDifference: number;        // our price minus competitor price
  priceDifferencePercent: number;
}

/** Margin analysis for a product or category over a period. */
export interface MarginAnalysis {
  productId: string | null;
  categoryId: string | null;
  storeId: string | null;
  periodStart: string;
  periodEnd: string;
  revenue: number;
  costOfGoods: number;
  grossMargin: number;
  grossMarginPercent: number;
  markdownAmount: number;
  promoDiscountAmount: number;
  netMargin: number;
  netMarginPercent: number;
}

/** Promotion impact assessment. */
export interface PromoImpact {
  promoId: string;
  promoName: string;
  promoType: "percent_off" | "bogo" | "fixed_price" | "bundle" | "loyalty_multiplier";
  startDate: string;
  endDate: string;
  affectedProductIds: string[];
  affectedStoreIds: string[];     // empty = all stores
  baselineSalesUnits: number;
  actualSalesUnits: number;
  incrementalUnits: number;
  totalDiscountGiven: number;
  incrementalRevenue: number;
  roiPercent: number;
  cannibalizedRevenue: number;
}
