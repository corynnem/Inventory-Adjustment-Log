"use client";

import { useMemo } from "react";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { PRODUCTS, Product } from "@/data/products";

interface Props {
  value: Product | null;
  onChange: (product: Product | null) => void;
  label: string;
  filterBy: "sku" | "description";
  error?: boolean;
  helperText?: string;
}

export default function ProductAutocomplete({ value, onChange, label, filterBy, error, helperText }: Props) {
  const options = useMemo(() => PRODUCTS, []);

  return (
    <Autocomplete
      options={options}
      value={value}
      onChange={(_, newValue) => onChange(newValue)}
      getOptionLabel={(opt) => (filterBy === "sku" ? opt.sku : opt.description)}
      isOptionEqualToValue={(opt, val) => opt.sku === val.sku}
      filterOptions={(opts, { inputValue }) => {
        const q = inputValue.toLowerCase();
        if (!q) return opts.slice(0, 50);
        return opts
          .filter((o) => o.sku.toLowerCase().includes(q) || o.description.toLowerCase().includes(q))
          .slice(0, 60);
      }}
      renderOption={(props, option) => {
        const { key, ...rest } = props as React.HTMLAttributes<HTMLLIElement> & { key?: React.Key };
        return (
          <li key={key} {...rest}>
            <Box>
              <Typography
                component="span"
                sx={{ fontFamily: "monospace", fontSize: "0.7rem", color: "text.secondary", display: "block", mb: 0.25 }}
              >
                {option.sku}
              </Typography>
              <Typography component="span" sx={{ fontSize: "0.8125rem", color: "text.primary" }}>
                {option.description}
              </Typography>
            </Box>
          </li>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          size="small"
          error={error}
          helperText={helperText}

        />
      )}
      noOptionsText="No products found"
    />
  );
}
