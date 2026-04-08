"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import { PRODUCTS, REASON_OPTIONS, type Reason, type Product } from "@/data/products";
import type { AdjustmentRow } from "@/types";
import ProductAutocomplete from "./ProductAutocomplete";

interface Props {
  onAdd: (row: AdjustmentRow) => void;
}

const todayISO = () => new Date().toISOString().slice(0, 10);

export default function AdjustmentForm({ onAdd }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [date, setDate] = useState(todayISO());
  const [reason, setReason] = useState<Reason | "">("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleProductChange = (product: Product | null) => {
    setSelectedProduct(product);
    if (errors.product) setErrors((e) => ({ ...e, product: "" }));
  };

  const adjustQty = (delta: number) => setQuantity((q) => q + delta);

  const handleQtyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val)) setQuantity(val);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!selectedProduct) errs.product = "Select a product";
    if (quantity === 0) errs.quantity = "Cannot be 0";
    if (!date) errs.date = "Required";
    if (!reason) errs.reason = "Select a reason";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate() || !selectedProduct || !reason) return;
    onAdd({
      id: `${Date.now()}-${Math.random()}`,
      sku: selectedProduct.sku,
      description: selectedProduct.description,
      quantity,
      dateRequested: date,
      reason: reason as Reason,
    });
    setSelectedProduct(null);
    setQuantity(1);
    setDate(todayISO());
    setReason("");
    setErrors({});
  };

  return (
    <Paper variant="outlined" sx={{ p: 3, mb: 3, borderColor: "divider" }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        New Row
      </Typography>
      <Divider sx={{ mb: 2.5 }} />

      <Grid container spacing={2} sx={{alignItems: "flex-start"}}>
        {/* Part Number */}
        <Grid size={{ xs: 1, sm: 6, md: 3 }}>
          <Typography
            variant="subtitle2"
            color="text.disabled"
            sx={{ mb: 0.75 }}
          >
            Part Number
          </Typography>
          <ProductAutocomplete
            value={selectedProduct}
            onChange={handleProductChange}
            label="Search SKU…"
            filterBy="sku"
            error={!!errors.product}
            helperText={errors.product}
          />
        </Grid>

        {/* Description */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Typography
            variant="subtitle2"
            color="text.disabled"
            sx={{ mb: 0.75 }}
          >
            Description
          </Typography>
          <ProductAutocomplete
            value={selectedProduct}
            onChange={handleProductChange}
            label="Search product name…"
            filterBy="description"
            error={!!errors.product}
          />
        </Grid>

        {/* Inventory +/- */}
        <Grid size={{ xs: 6, sm: 3, md: 1.5 }}>
          <Typography
            variant="subtitle2"
            color="text.disabled"
            sx={{ mb: 0.75 }}
          >
            Inventory +/−
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              size="small"
              onClick={() => adjustQty(-1)}
              sx={{
                border: "1.5px solid",
                borderColor: "divider",
                borderRadius: "8px 0 0 8px",
                p: "6px",
                bgcolor: "#f0efe9",
              }}
            >
              <RemoveIcon fontSize="small" />
            </IconButton>
            <TextField
              size="small"
              type="number"
              value={quantity}
              onChange={handleQtyChange}
              error={!!errors.quantity}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 0,
                  "& fieldset": { borderLeft: 0, borderRight: 0 },
                },
                textAlign: "center",
                fontFamily: "monospace",
                fontWeight: 600,
                width: 52,
                color:
                  quantity > 0
                    ? "#2d7a4f"
                    : quantity < 0
                    ? "#c0392b"
                    : "inherit",
              }}
            />
            <IconButton
              size="small"
              onClick={() => adjustQty(1)}
              sx={{
                border: "1.5px solid",
                borderColor: "divider",
                borderRadius: "0 8px 8px 0",
                p: "6px",
                bgcolor: "#f0efe9",
              }}
            >
              <AddIcon fontSize="small" />
            </IconButton>
          </Box>
          {errors.quantity && (
            <Typography variant="caption" color="error">
              {errors.quantity}
            </Typography>
          )}
        </Grid>

        {/* Date Requested */}
        <Grid size={{ xs: 6, sm: 3, md: 1.75 }}>
          <Typography
            variant="subtitle2"
            color="text.disabled"
            sx={{ mb: 0.75 }}
          >
            Date Requested
          </Typography>
          <TextField
            size="small"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            error={!!errors.date}
            helperText={errors.date}
            fullWidth
          />
        </Grid>

        {/* Reason */}
        <Grid size={{ xs: 12, sm: 6, md: 2.75 }}>
          <Typography
            variant="subtitle2"
            color="text.disabled"
            sx={{ mb: 0.75 }}
          >
            Reason
          </Typography>
          <TextField
            select
            size="small"
            value={reason}
            onChange={(e) => setReason(e.target.value as Reason)}
            error={!!errors.reason}
            helperText={errors.reason}
            fullWidth
            label={reason ? "" : "Select reason…"}
            slotProps={{
              inputLabel: {
                shrink: false
              }
            }}
          >
            {REASON_OPTIONS.map((r) => (
              <MenuItem key={r} value={r} sx={{ fontSize: "0.8125rem" }}>
                {r}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      <Box sx={{ mt: 2.5 }}>
        <Button
          variant="contained"
          fullWidth
          size="large"
          startIcon={<AddIcon />}
          onClick={handleSubmit}
          sx={{ py: 1.25 }}
        >
          Add Row to Table
        </Button>
      </Box>
    </Paper>
  );
}
