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

export interface BulkAdjustmentRow {
  line: string;
  item: string;
  breakdown: string;
  location: string;
  adjustQtyBy: number;
  newQuantity: number;
}
 
export interface NetsuiteRow {
  "Internal Id": string;
  "Tran Date": string;
  "Tran Id": string;
  "Inventory Adjustment Reason": string;
  "Adjustment Account": string;
  "Line": string;
  "Item": string;
  "Breakdown": string;
  "Location": string;
  "Adjust Qty By": number;
  "New Quantity": number;
}