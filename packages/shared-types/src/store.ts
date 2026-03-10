/** KPI snapshot for a store over a given period. */
export interface StoreKPI {
  kpiName: string;
  value: number;
  target: number;
  unit: "currency" | "percent" | "number" | "ratio";
  periodStart: string;
  periodEnd: string;
}

/** Aggregated store performance metrics. */
export interface StorePerformance {
  storeId: string;
  periodStart: string;
  periodEnd: string;
  totalSales: number;
  transactionCount: number;
  averageTransactionValue: number;
  footfallCount: number;
  conversionRate: number;
  salesPerSquareFoot: number;
  laborCostPercent: number;
  shrinkagePercent: number;
  kpis: StoreKPI[];
}

/** Retail store entity matching D365 Commerce channel structure. */
export interface Store {
  storeId: string;
  operatingUnitNumber: string;     // D365 operating unit
  name: string;
  storeType: "flagship" | "standard" | "outlet" | "pop_up";
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    countryCode: string;
  };
  timezone: string;
  squareFootage: number;
  openDate: string;
  status: "open" | "closed" | "renovation" | "pre_opening";
  districtId: string;
  regionId: string;
  defaultCurrencyCode: string;
  phone: string;
  email: string;
}
