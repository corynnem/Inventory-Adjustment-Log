/**
 * Formats an ISO date string (YYYY-MM-DD) as "31-Jul" style,
 * matching the inventory adjustment spreadsheet format.
 */
export function formatDate(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${day}-${months[month - 1]}`;
}

/**
 * Generates the tab-separated value string for a set of rows,
 * ready to paste directly into Excel.
 * Columns: Part Number | Description | Inventory +/- | Completed Y/N | Date Requested | Urgency | Reason
 */
export function rowsToTSV(rows: { sku: string; description: string; quantity: number; dateRequested: string; reason: string }[]): string {
  return rows
    .map((r) => [r.sku, r.description, r.quantity, "", formatDate(r.dateRequested), "", r.reason].join("\t"))
    .join("\n");
}
