"use client";

import { useState, useCallback } from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import AdjustmentForm from "@/components/InventoryAdjustment/AdjustmentForm";
import AdjustmentTable from "@/components/InventoryAdjustment/AdjustmentTable";
import { AdjustmentRow, SnackBarEvents } from "@/types";
import { rowsToTSV } from "@/utils/formatDate";

interface SnackbarStateProps {
    open: boolean,
    message: string,
    severity: SnackBarEvents
}

interface InventoryAdjustmentProps {
    setSnack: (args: SnackbarStateProps) => void
}

export default function InventoryAdjustment({
  setSnack,
}: InventoryAdjustmentProps) {
  const [rows, setRows] = useState<AdjustmentRow[]>([]);

  const showSnack = (
    message: string,
    severity: SnackBarEvents = SnackBarEvents.Success
  ) => setSnack({ open: true, message, severity });

  const handleAdd = useCallback((row: AdjustmentRow) => {
    setRows((prev) => [...prev, row]);
    showSnack("Row Added!");
  }, [showSnack]);

  const handleDelete = useCallback((id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const handleClearAll = () => {
    if (rows.length === 0) return;
    if (
      !window.confirm(
        `Clear all ${rows.length} row${rows.length !== 1 ? "s" : ""}?`
      )
    )
      return;
    setRows([]);
  };

  const handleCopyAll = async () => {
    if (rows.length === 0) {
      showSnack("No rows to copy yet.", SnackBarEvents.Warning);
      return;
    }
    const tsv = rowsToTSV(rows);
    try {
      await navigator.clipboard.writeText(tsv);
      showSnack(
        `✓ ${rows.length} row${
          rows.length !== 1 ? "s" : ""
        } copied — paste into Excel!`
      );
    } catch {
      // Fallback for older browsers
      const ta = document.createElement("textarea");
      ta.value = tsv;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showSnack("Copied to clipboard!");
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4, px: { xs: 2, md: 4 } }}>
      <Typography variant="h5" gutterBottom>
        Inventory Adjustment Builder
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
        Build rows for your adjustment spreadsheet. Click
        <strong>Copy All Rows</strong> to copy tab-separated values — paste
        directly into Excel.
      </Typography>

      <AdjustmentForm onAdd={handleAdd} />
      <AdjustmentTable
        rows={rows}
        onDelete={handleDelete}
        onClearAll={handleClearAll}
        onCopyAll={handleCopyAll}
      />
    </Container>
  );
}
