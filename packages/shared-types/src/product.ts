/** Product category hierarchy mirroring D365 Commerce category navigation. */
export interface ProductCategory {
  categoryId: string;
  name: string;
  parentCategoryId: string | null;
  level: number;
  isActive: boolean;
}

/** Extensible product attribute (color, size, material, etc.). */
export interface ProductAttribute {
  attributeId: string;
  name: string;
  dataType: "string" | "number" | "boolean" | "datetime";
  value: string | number | boolean;
  unitOfMeasure?: string;
  isSearchable: boolean;
}

/** Core product master aligned with D365 Commerce Released Products. */
export interface Product {
  productId: string;
  itemNumber: string;              // D365 item number
  name: string;
  description: string;
  categoryId: string;
  brand: string;
  vendor: string;
  vendorProductCode: string;
  barcode: string;
  unitOfMeasure: string;
  basePrice: number;
  costPrice: number;
  currencyCode: string;
  status: "active" | "discontinued" | "pending_approval" | "blocked";
  attributes: ProductAttribute[];
  imageUrls: string[];
  createdDate: string;             // ISO-8601
  modifiedDate: string;            // ISO-8601
}
