 
import React from "react";
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";

const SelectField =({
    label,
    value,
    onChange,
    options,
    placeholder,
  }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    options: Record<string, string>;
    placeholder?: string;
  }) => {
    const id = label.replace(/\s/g, "-").toLowerCase();
    return (
      <FormControl fullWidth size="small">
        <InputLabel
          id={id}
          sx={{
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </InputLabel>
        <Select
          labelId={id}
          value={value}
          label={label}
          onChange={(e) => onChange(e.target.value)}
          sx={{ fontFamily: "monospace", fontSize: "0.8rem" }}
        >
          <MenuItem value="">
            <em style={{ fontFamily: "inherit", color: "#a3a3a3" }}>
              {placeholder ?? "Select…"}
            </em>
          </MenuItem>
          {Object.entries(options).map(([k, v]) => (
            <MenuItem key={k} value={k} sx={{ fontFamily: "monospace", fontSize: "0.8rem" }}>
              {k} — {v}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }

  export default SelectField;