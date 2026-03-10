/** Current inventory position for a product at a location. */
export interface InventoryLevel {
  productId: string;
  itemNumber: string;
  storeId: string;
  warehouseId: string | null;
  onHandQuantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  inTransitQuantity: number;
  reorderPoint: number;
  safetyStock: number;
  unitOfMeasure: string;
  lastCountDate: string;
  lastReceivedDate: string | null;
  updatedDate: string;
}

/** System-generated reorder recommendation. */
export interface ReorderSuggestion {
  suggestionId: string;
  productId: string;
  itemNumber: string;
  storeId: string;
  vendorId: string;
  currentOnHand: number;
  projectedDemand: number;
  suggestedOrderQuantity: number;
  reorderPoint: number;
  estimatedLeadTimeDays: number;
  estimatedDeliveryDate: string;
  priority: "critical" | "high" | "medium" | "low";
  status: "pending" | "approved" | "ordered" | "dismissed";
  createdDate: string;
}

/** Stockout risk assessment for proactive alerts. */
export interface StockoutRisk {
  productId: string;
  itemNumber: string;
  storeId: string;
  currentOnHand: number;
  averageDailySales: number;
  daysOfSupply: number;
  riskLevel: "critical" | "high" | "medium" | "low";
  projectedStockoutDate: string | null;
  recommendedAction: string;
  estimatedRevenueLoss: number;
  assessedDate: string;
}
