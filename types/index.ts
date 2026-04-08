import type { Reason } from "@/data/products";

export interface AdjustmentRow {
  id: string;
  sku: string;
  description: string;
  quantity: number;
  dateRequested: string; // ISO date string e.g. "2026-07-31"
  reason: Reason;
}

export enum SnackBarEvents {
  Success = "success",
  Info = "info",
  Warning = "warning",
}

export enum Tabs {
  InventoryAdjustment = "inventoryAdjustment",
  BulkAdjustment = 'bulkAdjustment',
  SKUBuilder = 'skuBuilder'
}