/** Fulfillment status for an order aligned with D365 Commerce order lifecycle. */
export type FulfillmentStatus =
  | "pending"
  | "accepted"
  | "picking"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

/** Shipment tracking details linked to an order. */
export interface ShipmentTracking {
  trackingId: string;
  carrier: string;
  trackingNumber: string;
  shippedDate: string;
  estimatedDeliveryDate: string;
  actualDeliveryDate: string | null;
  status: "in_transit" | "out_for_delivery" | "delivered" | "exception";
  trackingUrl: string;
}

/** Individual line item within an order. */
export interface OrderLine {
  lineNumber: number;
  productId: string;
  itemNumber: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discountAmount: number;
  taxAmount: number;
  lineTotal: number;
  fulfillmentStatus: FulfillmentStatus;
  fulfillmentLocationId: string;
  shipmentTracking: ShipmentTracking | null;
}

/** Sales order matching D365 Commerce order structure. */
export interface Order {
  orderId: string;
  salesOrderNumber: string;       // D365 sales order number
  channelId: string;
  channelType: "store" | "online" | "call_center";
  customerId: string;
  customerAccount: string;
  storeId: string | null;
  orderDate: string;
  requestedDeliveryDate: string | null;
  status: "created" | "processing" | "fulfilled" | "completed" | "cancelled";
  fulfillmentStatus: FulfillmentStatus;
  lines: OrderLine[];
  subtotal: number;
  totalDiscount: number;
  totalTax: number;
  totalAmount: number;
  currencyCode: string;
  paymentMethod: string;
  loyaltyPointsEarned: number;
  loyaltyPointsRedeemed: number;
  createdDate: string;
  modifiedDate: string;
}
