/**
 * Dynamics 365 Commerce connector for product catalog data.
 * Handles product search, details, attributes, variants, and AI-enriched attributes.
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

export interface SearchProductsParams {
  query: string;
  categoryId?: string;
  attributes?: Record<string, string>;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortDirection?: string;
  limit?: number;
  offset?: number;
}

export interface ProductDetailsParams {
  productId: string;
  includeVariants?: boolean;
  includeMedia?: boolean;
}

export interface ProductAttributesParams {
  productId: string;
  attributeGroupId?: string;
}

export interface SimilarProductsParams {
  productId: string;
  maxResults?: number;
  strategy?: string;
}

export interface EnrichAttributesParams {
  productId: string;
  enrichmentType: string;
}

export interface ProductSearchResult {
  productId: string;
  productNumber: string;
  productName: string;
  description: string;
  categoryName: string;
  categoryHierarchy: string[];
  basePrice: number;
  currencyCode: string;
  primaryImageUrl: string;
  availability: string;
  averageRating: number;
}

export interface ProductDetails {
  productId: string;
  productNumber: string;
  productName: string;
  description: string;
  longDescription: string;
  categoryId: string;
  categoryName: string;
  categoryHierarchy: string[];
  productType: string;
  basePrice: number;
  currencyCode: string;
  unitOfMeasure: string;
  weight: number;
  weightUnit: string;
  dimensions: { length: number; width: number; height: number; unit: string };
  primaryImageUrl: string;
  mediaGallery: Array<{ url: string; type: string; altText: string }>;
  availability: string;
  averageRating: number;
  reviewCount: number;
  variants: ProductVariant[];
  attributes: ProductAttribute[];
  relatedProducts: string[];
}

export interface ProductVariant {
  variantId: string;
  variantNumber: string;
  dimensions: Record<string, string>;
  price: number;
  inventoryAvailable: number;
  sku: string;
  barcode: string;
}

export interface ProductAttribute {
  attributeId: string;
  attributeName: string;
  attributeGroupName: string;
  value: string;
  dataType: string;
  unitOfMeasure?: string;
}

export interface SimilarProduct {
  productId: string;
  productName: string;
  similarityScore: number;
  matchedAttributes: string[];
  basePrice: number;
  primaryImageUrl: string;
}

export interface EnrichedAttributes {
  productId: string;
  enrichmentType: string;
  generatedAttributes: Array<{
    attributeName: string;
    attributeValue: string;
    confidence: number;
    source: string;
  }>;
  suggestedCategories: string[];
  suggestedTags: string[];
}

class Dynamics365CatalogConnector {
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

  async searchProducts(params: SearchProductsParams): Promise<ProductSearchResult[]> {
    return this.request<ProductSearchResult[]>("/commerce/products/search", {
      "$search": params.query,
      categoryId: params.categoryId,
      minPrice: params.minPrice,
      maxPrice: params.maxPrice,
      "$orderby": params.sortBy ? `${params.sortBy} ${params.sortDirection ?? "asc"}` : undefined,
      "$top": params.limit,
      "$skip": params.offset,
    });
  }

  async getProductDetails(params: ProductDetailsParams): Promise<ProductDetails> {
    return this.request<ProductDetails>(`/commerce/products/${params.productId}`, {
      includeVariants: params.includeVariants,
      includeMedia: params.includeMedia,
    });
  }

  async getProductAttributes(params: ProductAttributesParams): Promise<ProductAttribute[]> {
    return this.request<ProductAttribute[]>(`/commerce/products/${params.productId}/attributes`, {
      attributeGroupId: params.attributeGroupId,
    });
  }

  async getSimilarProducts(params: SimilarProductsParams): Promise<SimilarProduct[]> {
    return this.request<SimilarProduct[]>(`/commerce/products/${params.productId}/similar`, {
      maxResults: params.maxResults,
      strategy: params.strategy,
    });
  }

  async enrichProductAttributes(params: EnrichAttributesParams): Promise<EnrichedAttributes> {
    return this.request<EnrichedAttributes>(`/commerce/products/${params.productId}/enrich`, {
      enrichmentType: params.enrichmentType,
    });
  }
}

export const connector = new Dynamics365CatalogConnector();
