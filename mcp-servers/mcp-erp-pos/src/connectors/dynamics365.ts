/**
 * Dynamics 365 Commerce connector for ERP & POS data.
 * Handles authentication, base URL configuration, and typed request methods
 * for sales, transactions, financials, and store performance data.
 */

export interface D365AuthConfig {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  environment: string;
}

export interface D365TokenResponse {
  accessToken: string;
  expiresOn: Date;
}

export interface SalesDataParams {
  storeId?: string;
  startDate: string;
  endDate: string;
  channel?: string;
}

export interface TransactionHistoryParams {
  storeId?: string;
  terminalId?: string;
  startDate: string;
  endDate: string;
  transactionType?: string;
  limit?: number;
}

export interface FinancialSummaryParams {
  storeId?: string;
  period: string;
  fiscalYear?: number;
}

export interface StorePerformanceParams {
  storeId: string;
  startDate: string;
  endDate: string;
  metrics?: string[];
}

export interface ProductSalesParams {
  productId?: string;
  categoryId?: string;
  storeId?: string;
  startDate: string;
  endDate: string;
  topN?: number;
}

export interface SalesData {
  storeId: string;
  storeName: string;
  totalRevenue: number;
  totalTransactions: number;
  averageTransactionValue: number;
  currencyCode: string;
  periodStart: string;
  periodEnd: string;
  channelBreakdown: Array<{
    channel: string;
    revenue: number;
    transactionCount: number;
  }>;
}

export interface Transaction {
  transactionId: string;
  storeId: string;
  terminalId: string;
  staffId: string;
  transactionDate: string;
  transactionType: string;
  totalAmount: number;
  currencyCode: string;
  paymentMethod: string;
  lineItems: Array<{
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    discountAmount: number;
  }>;
}

export interface FinancialSummary {
  period: string;
  fiscalYear: number;
  grossRevenue: number;
  netRevenue: number;
  costOfGoodsSold: number;
  grossMargin: number;
  grossMarginPercentage: number;
  operatingExpenses: number;
  netIncome: number;
  currencyCode: string;
  storeBreakdown: Array<{
    storeId: string;
    storeName: string;
    revenue: number;
    margin: number;
  }>;
}

export interface StorePerformance {
  storeId: string;
  storeName: string;
  periodStart: string;
  periodEnd: string;
  metrics: {
    totalRevenue: number;
    totalTransactions: number;
    averageBasketSize: number;
    footfallCount: number;
    conversionRate: number;
    salesPerSquareFoot: number;
    laborCostPercentage: number;
    shrinkagePercentage: number;
    customerSatisfactionScore: number;
  };
  comparisonPeriod?: {
    totalRevenue: number;
    revenueChangePercentage: number;
    transactionChangePercentage: number;
  };
}

export interface ProductSalesData {
  productId: string;
  productName: string;
  categoryName: string;
  totalUnitsSold: number;
  totalRevenue: number;
  averageSellingPrice: number;
  returnRate: number;
  marginPercentage: number;
  storeBreakdown: Array<{
    storeId: string;
    storeName: string;
    unitsSold: number;
    revenue: number;
  }>;
}

class Dynamics365CommerceConnector {
  private baseUrl: string;
  private authConfig: D365AuthConfig;
  private token: D365TokenResponse | null = null;

  constructor() {
    this.authConfig = {
      tenantId: process.env.D365_TENANT_ID ?? "",
      clientId: process.env.D365_CLIENT_ID ?? "",
      clientSecret: process.env.D365_CLIENT_SECRET ?? "",
      environment: process.env.D365_ENVIRONMENT ?? "",
    };
    this.baseUrl = `https://${this.authConfig.environment}.operations.dynamics.com/api/v1`;
  }

  async authenticate(): Promise<D365TokenResponse> {
    // TODO: Implement OAuth2 client credentials flow against Azure AD
    // POST https://login.microsoftonline.com/{tenantId}/oauth2/v2.0/token
    // scope: https://operations.dynamics.com/.default
    throw new Error("Not implemented: authenticate with Azure AD for Dynamics 365");
  }

  private async ensureAuthenticated(): Promise<string> {
    if (!this.token || this.token.expiresOn <= new Date()) {
      this.token = await this.authenticate();
    }
    return this.token.accessToken;
  }

  private async request<T>(endpoint: string, params?: Record<string, unknown>): Promise<T> {
    const token = await this.ensureAuthenticated();
    const url = new URL(`${this.baseUrl}${endpoint}`);
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "OData-Version": "4.0",
      },
    });

    if (!response.ok) {
      throw new Error(`Dynamics 365 API error: ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as T;
  }

  async getSalesData(params: SalesDataParams): Promise<SalesData> {
    return this.request<SalesData>("/commerce/sales/summary", {
      storeId: params.storeId,
      startDate: params.startDate,
      endDate: params.endDate,
      channel: params.channel,
    });
  }

  async getTransactionHistory(params: TransactionHistoryParams): Promise<Transaction[]> {
    return this.request<Transaction[]>("/commerce/transactions", {
      storeId: params.storeId,
      terminalId: params.terminalId,
      startDate: params.startDate,
      endDate: params.endDate,
      transactionType: params.transactionType,
      "$top": params.limit,
    });
  }

  async getFinancialSummary(params: FinancialSummaryParams): Promise<FinancialSummary> {
    return this.request<FinancialSummary>("/commerce/financials/summary", {
      storeId: params.storeId,
      period: params.period,
      fiscalYear: params.fiscalYear,
    });
  }

  async getStorePerformance(params: StorePerformanceParams): Promise<StorePerformance> {
    return this.request<StorePerformance>(`/commerce/stores/${params.storeId}/performance`, {
      startDate: params.startDate,
      endDate: params.endDate,
      metrics: params.metrics?.join(","),
    });
  }

  async getProductSales(params: ProductSalesParams): Promise<ProductSalesData[]> {
    return this.request<ProductSalesData[]>("/commerce/products/sales", {
      productId: params.productId,
      categoryId: params.categoryId,
      storeId: params.storeId,
      startDate: params.startDate,
      endDate: params.endDate,
      "$top": params.topN,
    });
  }
}

export const connector = new Dynamics365CommerceConnector();
