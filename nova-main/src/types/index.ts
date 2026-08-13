// Core product configuration types

export type ModelId = 'nova-one' | 'nova-one-pro' | 'nova-one-ultra';
export type FinishId = 'obsidian' | 'silver' | 'titanium';
export type StorageId = '128gb' | '256gb' | '512gb';
export type ProtectionId = 'none' | 'standard-case' | 'premium-case';

export interface ProductModel {
  id: ModelId;
  name: string;
  tagline: string;
  price: number;
  features: string[];
  recommended?: boolean;
}

export interface ProductFinish {
  id: FinishId;
  name: string;
  /** Hex color used by the 3D material */
  color: string;
  /** Metalness 0-1 */
  metalness: number;
  /** Roughness 0-1 */
  roughness: number;
  /** Price add-on */
  price: number;
  swatch: string;
}

export interface StorageOption {
  id: StorageId;
  label: string;
  price: number;
}

export interface ProtectionOption {
  id: ProtectionId;
  label: string;
  price: number;
}

export interface PricingSelection {
  model: ModelId;
  finish: FinishId;
  storage: StorageId;
  protection: ProtectionId;
}

export interface PricingBreakdown {
  model: ProductModel;
  finish: ProductFinish;
  storage: StorageOption;
  protection: ProtectionOption;
  total: number;
}

// Hotspot types

export type HotspotId = 'display' | 'dial' | 'core' | 'battery';

export interface Hotspot {
  id: HotspotId;
  label: string;
  title: string;
  description: string;
  /** Position on the 3D model in local space */
  position: [number, number, number];
}

// Analytics

export type AnalyticsEvent =
  | 'hero_cta_clicked'
  | 'product_explored'
  | 'hotspot_clicked'
  | 'pricing_model_selected'
  | 'pricing_finish_selected'
  | 'pricing_storage_selected'
  | 'pricing_protection_selected'
  | 'configure_clicked'
  | 'purchase_clicked'
  | 'nav_link_clicked';

export interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined;
}

// Checkout

export interface CheckoutItem {
  product: string;
  variant: string;
  finish: string;
  storage: string;
  accessories: string;
  quantity: number;
  total: number;
}
