/**
 * Dynamics 365 connector for Warehouse Management (WMS) and Order Management (OMS) data.
 * Handles inventory levels, order status, fulfillment pipelines, shipment tracking, and backorders.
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

export interface InventoryLevelsParams {
  productId?: string;
  storeId?: string;
  warehouseId?: string;
  locationId?: string;
  belowReorderPoint?: boolean;
}

export interface OrderStatusParams {
  orderId: string;
}

export interface FulfillmentStatusParams {
  storeId?: string;
  warehouseId?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  limit?: number;
}

export interface ShipmentTrackingParams {
  shipmentId?: string;
  orderId?: string;
  trackingNumber?: string;
}

export interface BackorderListParams {
  storeId?: string;
  warehouseId?: string;
  categoryId?: string;
  sortBy?: string;
  limit?: number;
}

export interface InventoryLevel {
  productId: string;
  productName: string;
  productNumber: string;
  locationId: string;
  locationType: string;
  locationName: string;
  onHandQuantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  orderedQuantity: number;
  reorderPoint: number;
  safetyStock: number;
  unitOfMeasure: string;
  lastCountDate: string;
  batchNumber?: string;
  serialNumber?: string;
}

export interface OrderStatus {
  orderId: string;
  orderNumber: string;
  orderType: string;
  customerName: string;
  customerId: string;
  orderDate: string;
  requestedDeliveryDate: string;
  estimatedDeliveryDate: string;
  status: string;
  fulfillmentStatus: string;
  paymentStatus: string;
  totalAmount: number;
  currencyCode: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  lineItems: Array<{
    lineNumber: number;
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    fulfillmentStatus: string;
    warehouseId: string;
  }>;
  shipments: Array<{
    shipmentId: string;
    carrier: string;
    trackingNumber: string;
    status: string;
    shippedDate?: string;
    deliveredDate?: string;
  }>;
}

export interface FulfillmentPipeline {
  fulfillmentId: string;
  orderId: string;
  orderNumber: string;
  status: string;
  fulfillmentType: string;
  sourceWarehouseId: string;
  sourceWarehouseName: string;
  destinationType: string;
  destinationId: string;
  destinationName: string;
  createdDate: string;
  promisedDate: string;
  pickingStatus: string;
  packingStatus: string;
  shippingStatus: string;
  lineItems: Array<{
    productId: string;
    productName: string;
    quantity: number;
    pickedQuantity: number;
    packedQuantity: number;
    shippedQuantity: number;
  }>;
}

export interface ShipmentTracking {
  shipmentId: string;
  orderId: string;
  orderNumber: string;
  carrier: string;
  carrierService: string;
  trackingNumber: string;
  status: string;
  estimatedDeliveryDate: string;
  actualDeliveryDate?: string;
  shippedDate: string;
  weight: number;
  weightUnit: string;
  trackingEvents: Array<{
    timestamp: string;
    location: string;
    status: string;
    description: string;
  }>;
}

export interface BackorderItem {
  backorderId: string;
  productId: string;
  productName: string;
  productNumber: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  quantityBackordered: number;
  quantityOnOrder: number;
  expectedArrivalDate: string;
  daysOnBackorder: number;
  warehouseId: string;
  warehouseName: string;
  priority: string;
  supplierName: string;
  purchaseOrderNumber?: string;
}

class Dynamics365WmsOmsConnector {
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

  async getInventoryLevels(params: InventoryLevelsParams): Promise<InventoryLevel[]> {
    return this.request<InventoryLevel[]>("/warehouse/inventory/onhand", {
      productId: params.productId,
      storeId: params.storeId,
      warehouseId: params.warehouseId,
      locationId: params.locationId,
      belowReorderPoint: params.belowReorderPoint,
    });
  }

  async getOrderStatus(params: OrderStatusParams): Promise<OrderStatus> {
    return this.request<OrderStatus>(`/commerce/orders/${params.orderId}`);
  }

  async getFulfillmentStatus(params: FulfillmentStatusParams): Promise<FulfillmentPipeline[]> {
    return this.request<FulfillmentPipeline[]>("/commerce/fulfillment/pipeline", {
      storeId: params.storeId,
      warehouseId: params.warehouseId,
      status: params.status,
      startDate: params.startDate,
      endDate: params.endDate,
      "$top": params.limit,
    });
  }

  async getShipmentTracking(params: ShipmentTrackingParams): Promise<ShipmentTracking> {
    const endpoint = params.shipmentId
      ? `/commerce/shipments/${params.shipmentId}`
      : "/commerce/shipments/lookup";

    return this.request<ShipmentTracking>(endpoint, {
      orderId: params.orderId,
      trackingNumber: params.trackingNumber,
    });
  }

  async getBackorderList(params: BackorderListParams): Promise<BackorderItem[]> {
    return this.request<BackorderItem[]>("/warehouse/backorders", {
      storeId: params.storeId,
      warehouseId: params.warehouseId,
      categoryId: params.categoryId,
      "$orderby": params.sortBy,
      "$top": params.limit,
    });
  }
}

export const connector = new Dynamics365WmsOmsConnector();
