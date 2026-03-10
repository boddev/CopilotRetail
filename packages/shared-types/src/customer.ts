/** Loyalty program account linked to a customer in D365 Commerce. */
export interface LoyaltyAccount {
  loyaltyCardNumber: string;
  tierId: string;
  tierName: string;
  pointsBalance: number;
  lifetimePoints: number;
  enrollmentDate: string;
  expirationDate: string | null;
  status: "active" | "suspended" | "expired";
}

/** Marketing / analytics customer segment. */
export interface CustomerSegment {
  segmentId: string;
  name: string;
  description: string;
  criteria: Record<string, unknown>;
  customerCount: number;
  createdDate: string;
  modifiedDate: string;
}

/** Customer master record aligned with D365 Commerce customer entity. */
export interface Customer {
  customerId: string;
  customerAccount: string;        // D365 customer account number
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    countryCode: string;
  };
  dateOfBirth: string | null;
  gender: string | null;
  preferredStoreId: string | null;
  loyaltyAccount: LoyaltyAccount | null;
  segmentIds: string[];
  lifetimeValue: number;
  totalOrders: number;
  averageOrderValue: number;
  firstPurchaseDate: string | null;
  lastPurchaseDate: string | null;
  optInEmail: boolean;
  optInSms: boolean;
  createdDate: string;
  modifiedDate: string;
}
