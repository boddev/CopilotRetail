/** Inclusive date range used across all analytics queries. */
export interface DateRange {
  from: string; // ISO-8601 date
  to: string;   // ISO-8601 date
}

/** Generic wrapper for paginated API responses. */
export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
}

/** Single KPI data point returned by calculator utilities. */
export interface KPIValue {
  name: string;
  value: number;
  formattedValue: string;
  unit: "currency" | "percent" | "number" | "ratio";
  trend?: "up" | "down" | "flat";
  previousValue?: number;
}

/** Application-level user roles aligned with Dynamics 365 Commerce security. */
export enum UserRole {
  STORE_MANAGER = "STORE_MANAGER",
  HQ_BUYER = "HQ_BUYER",
  DISTRICT_MANAGER = "DISTRICT_MANAGER",
  MERCHANDISER = "MERCHANDISER",
  STORE_ASSOCIATE = "STORE_ASSOCIATE",
}

/** Bounded domains that map to D365 Commerce modules. */
export enum RetailDomain {
  INVENTORY = "INVENTORY",
  PRICING = "PRICING",
  WORKFORCE = "WORKFORCE",
  STORE_OPS = "STORE_OPS",
  CUSTOMER = "CUSTOMER",
  ORDER = "ORDER",
  PRODUCT = "PRODUCT",
}
