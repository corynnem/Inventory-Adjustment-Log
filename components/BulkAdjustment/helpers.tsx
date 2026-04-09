import { BulkAdjustmentRow, NetsuiteRow } from "@/types";

import * as XLSX from "xlsx";

export const ADJUSTMENT_REASONS = [
  "Cycle Count Adjustment",
  "Damaged Goods",
  "Found Inventory",
  "Lost Inventory",
  "Mis-Ship",
  "Obsolete Inventory",
  "Physical Inventory Count",
  "Promotional Use",
  "Quality Hold",
  "Return to Stock",
  "Scrapped",
  "Shrinkage",
  "Transfer Error",
  "Warranty Replacement",
  "Write-Off",
];

export const ADJUSTMENT_ACCOUNTS = [
  "10001 Cash - Operating - SYB (7570)",
  "10003 Cash - Wintrust (1918)",
  "10004 Cash - Wintrust (LOC)",
  "10099 Undeposited Funds",
  "11000 Accounts Receivable",
  "11001 Accounts Receivable - EUR",
  "11002 Accounts Receivable - AUD",
  "11003 Accounts Receivable - CAD",
  "11004 Accounts Receivable - GBP",
  "11006 Accounts Receivable - Amazon",
  "11009 Allowance for Doubtful Accounts",
  "11101 Prepaid Expense",
  "11102 Advances Paid",
  "11105 Other Receivable",
  "11106 Employee Receivable",
  "11107 Security Deposits",
  "11108 Shopify Variance",
  "12105 Inventory : Prepaid Inventory",
  "12110 Inventory : Inventory:Finished Goods",
  "12115 Inventory : Inventory Overhead",
  "12200 Inventory : Inventory In Transit",
  "12201 Purchases Returned Not Credited",
  "13005 Fixed Assets : Vehicles",
  "13007 Fixed Assets : Equipment",
  "13009 Fixed Assets : Office Equipment",
  "13011 Fixed Assets : Leasehold Improvements",
  "13099 Fixed Assets : Accumulated Depreciation",
  "13506 Trademark",
  "13599 Intangible Assets : Accumulated Amortization",
  "14000 Goodwill",
  "14005 Goodwill - Accumulated Amortiza",
  "15000 Operating Lease Right-to-Use",
  "20000 Accounts Payable - CAD",
  "20001 Accounts Payable",
  "20002 Accounts Payable - EUR",
  "20003 Accounts Payable - GBP",
  "20101 CC - AMEX Skymiles (1009)",
  "20102 CC - AMEX Reserve (2003)",
  "20103 CC - CapitalOne Spark (5665)",
  "20104 CC - CapitalOne Spark (3755)",
  "20105 CC - AMEX Delta Platinum (2007)",
  "20106 CC - AMEX Reserve (3001)",
  "20107 CC - CapitalOne Spark (9327)",
  "20108 Ramp Card Liability",
  "20150 Line of Credit - SYB (0234)",
  "20170 N/P SYB Equipment Loan S/T",
  "20171 N/P SYB TPM2 - S/T",
  "20172 N/P SYB TPM3 - S/T",
  "20173 Crudcloth Liability",
  "20174 N/P - Wintrust - ST",
  "20175 NP/ - Aldine - ST",
  "20200 Gift Cards Outstanding",
  "20250 Sales Tax/GST/VAT Payable",
  "20300 Deferred Revenue",
  "20500 Accrued Purchases",
  "20600 Refunds Payable",
  "20700 Customer Deposits",
  "20900 Accrued - Other",
  "20901 Lease current portion",
  "20905 Accrued Interest",
  "21000 Accrued Warranty Liabilities",
  "22001 Federal Taxes Payable - Current",
  "22002 State Taxes Payable - Current",
  "24001 Payroll Liabilities : Accrued Payroll",
  "24002 Payroll Liabilities : Payroll Taxes Payable",
  "24003 Payroll Liabilities : State W/H Payable",
  "24004 Payroll Liabilities : FUTA Payable",
  "24005 Payroll Liabilities : SUTA Payable",
  "24006 Payroll Liabilities : 401K Payable",
  "26170 N/P SYB Equipment Loan - LT",
  "26171 N/P SYB TPM2 - L/T",
  "26172 N/P SYB TPM3 - L/T",
  "26180 Wintrust - Senior Debt",
  "26181 Aldine - Sub-Debt",
  "26190 Capitalized Loan Fees - Debt Di",
  "26200 Operating Lease Liability",
  "27001 Deferred Federal Taxes Liability",
  "27002 Deferred State Taxes Liability",
  "30000 Opening Balance",
  "30020 NewCo Equity",
  "32000 Retained Earnings",
  "39000 Cumulative Translation Adjustment",
  "40001 Sales : Sales - Inflation",
  "40002 Sales : Sales - Tools",
  "40003 Sales : Sales - Packs",
  "40004 Sales : Sales - Accessories",
  "40005 Sales : Sales - Replacements",
  "40006 Sales : Sales - Hydration",
  "40007 Sales : Sales - OEM",
  "40008 Sales : Sales - Lubricants",
  "40009 Sales : Sales - Sealants",
  "40010 Sales : Sales - Cleaners",
  "40011 Sales : Sales - Omata",
  "40013 Sales : Sales - Manufacturing",
  "40014 Sales : Sales - 3D Printed Manufacturing",
  "40015 Sales : Sales - Distributed Items",
  "40016 Sales : Sales - Crud Cloth",
  "40017 Sales : Sales - Apparel/Promo",
  "40018 Sales : Tires and Tire Care",
  "40019 Shipping & Handling Income",
  "40020 Discounts/Promotions",
  "40030 Refunds-Allowances",
  "49900 Uncategorized Income",
  "50001 Cost of Goods Sold : Materials - Inflation",
  "50002 Cost of Goods Sold : Materials - Tools",
  "50003 Cost of Goods Sold : Materials - Packs",
  "50004 Cost of Goods Sold : Materials - Accessories",
  "50005 Cost of Goods Sold : Materials - Replacements",
  "50006 Cost of Goods Sold : Materials - Hydration",
  "50007 Cost of Goods Sold : Materials- OEM",
  "50008 Cost of Goods Sold : Materials - Lubricants",
  "50009 Cost of Goods Sold : Materials - Sealants",
  "50010 Cost of Goods Sold : Materials - Cleaners",
  "50011 Cost of Goods Sold : Materials - Omata",
  "50014 Cost of Goods Sold : Materials - 3D Printed Manufact",
  "50016 Cost of Goods Sold : Materials - Crud Cloth",
  "50017 Cost of Goods Sold : Materials - Apparel/Promo",
  "50018 Cost of Goods Sold : Tires and Tire Care COGS",
  "51001 Cost of Goods Sold : Warranty Costs",
  "51002 Cost of Goods Sold : Warranty Costs:51002 · Mis-Ship Expense",
  "51005 Cost of Goods Sold : Scrapped Inventory",
  "51050 Cost of Goods Sold : Inventory Adjustment",
  "55005 Cost of Goods Sold : Subcontract Srvcs - Mfg",
  "55007 Cost of Goods Sold : Third Party Logistics",
  "55008 Amazon Settlement Variance",
  "55010 Cost of Goods Sold : Freight & delivery - Incoming",
  "55012 Cost of Goods Sold : Freight & delivery- Outgoing",
  "55015 Cost of Goods Sold : Duties & Brokerage",
  "55017 Cost of Goods Sold : Foreign Vat Paid",
  "55019 Cost of Goods Sold : Manufacturing Supplies and Overhead",
  "56000 Cost of Goods Sold : Salaries & Wages-Manufacturing",
  "56001 Cost of Goods Sold : Bonuses Expense - Manufacturing",
  "56002 Cost of Goods Sold : Bonuses Exec - Manufacturing",
  "56003 Cost of Goods Sold : Payroll Taxes-Manufacturing",
  "57000 Inventory FMV Adjustments",
  "60100 Engineering Expense : Salaries & Wages-Engineering",
  "60105 Engineering Expense : Bonuses-Engineering",
  "60115 Engineering Expense : Payroll Taxes-Engineering",
  "60150 Engineering Expense : Professional Fees - Engineering",
  "60205 Engineering Expense : Engineering Supplies",
  "60207 Engineering Expense : Engineering Subcontractor Exp",
  "60310 Engineering Expense : Engineering Software Expense",
  "60320 Engineering Expense : R&D Materials-Eng",
  "60330 Engineering Expense : Supplier Owned Tooling",
  "60401 Engineering Expense : R&D Tax Credit",
  "60405 Engineering Expense : Repairs & Maintenance-Eng",
  "66100 Condensed Item Adj. Expense",
  "66900 Reconciliation Discrepancies",
  "69800 Uncategorized Expenses",
  "51050 Cost of Goods Sold : Inventory Adjustment",
  "57000 Inventory FMV Adjustments",
];

export const LOCATIONS = [
  "1.1 Silca HQ",
  "1.2 QC Hold",
  "1.3 Vendor Location",
  "1.4 Shopify POS",
  "2.1 3PL Location 1 : Netherlands",
  "2.2 3PL Location 2 : United Kingdom",
  "2.3 3PL Location 3 : Australia",
  "2.4 3PL Location 4 : Canada",
  "3.1 Amazon Warehouse",
  "3.2 Amazon Global",
  "Drop Ship",
];

export const todayISO = (): string => {
  return new Date().toISOString().split("T")[0];
};

export const parseExcelToRows = (file: File): Promise<BulkAdjustmentRow[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target!.result as ArrayBuffer);
        const wb = XLSX.read(data, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, {
          defval: "",
        });

        const rows: BulkAdjustmentRow[] = json.map((r, i) => {
          // Try common column name variants for each field
          const get = (...keys: string[]) => {
            for (const k of keys) {
              const match = Object.keys(r).find(
                (col) => col.trim().toLowerCase() === k.toLowerCase()
              );
              if (match !== undefined) return String(r[match] ?? "");
            }
            return "";
          };
          const getNum = (...keys: string[]) => {
            const v = get(...keys);
            return isNaN(Number(v)) ? 0 : Number(v);
          };

          return {
            line: get("line") || String(i + 1),
            item: get("item", "sku", "part number", "part_number", "partno"),
            breakdown: get("breakdown", "memo", "notes", "description"),
            location: get("location", "loc"),
            adjustQtyBy: getNum(
              "adjust qty by",
              "adjustqtyby",
              "adjust_qty",
              "qty",
              "quantity",
              "inventory +/-"
            ),
            newQuantity: getNum(
              "new quantity",
              "newquantity",
              "new_qty",
              "new qty"
            ),
          };
        });

        resolve(rows.filter((r) => r.item));
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

export const buildNetsuiteRows = (
  rows: BulkAdjustmentRow[],
  header: {
    internalId: string;
    tranId: string;
    reason: string;
    account: string;
  }
): NetsuiteRow[] => {
  const date = todayISO();
  return rows.map((r) => ({
    "Internal Id": header.internalId,
    "Tran Date": date,
    "Tran Id": header.tranId,
    "Inventory Adjustment Reason": header.reason,
    "Adjustment Account": header.account,
    Line: r.line,
    Item: r.item,
    Breakdown: r.breakdown,
    Location: r.location,
    "Adjust Qty By": r.adjustQtyBy,
    "New Quantity": r.newQuantity,
  }));
};

export const exportCSV = (nsRows: NetsuiteRow[], filename: string) => {
  const ws = XLSX.utils.json_to_sheet(nsRows);
  const csv = XLSX.utils.sheet_to_csv(ws);
  const blob = new Blob([csv], { type: "text/csv;charset=windows-1252;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportXLSX = (nsRows: NetsuiteRow[], filename: string) => {
  const ws = XLSX.utils.json_to_sheet(nsRows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Inventory Adjustment");
  XLSX.writeFile(wb, filename);
};
