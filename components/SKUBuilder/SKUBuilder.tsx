"use client";

import { useState, useMemo } from "react";
import SelectField from "./SelectField";
import SegmentBadge from "./SegmentBadge";
import { theme } from "@/theme";
import {
  SEGMENT_BB_CATEGORY,
  SEGMENT_CCC_FAMILY,
  SEGMENT_DDD_TYPE,
  SEGMENT_EE_SIZE,
  SEGMENT_FF_COLOR,
  SkuState,
  buildSku,
  buildDescription,
} from "./helpers";

 
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  AppBar,
  Toolbar,
  Chip,
  Stack,
  Grid,
} from "@mui/material";
import {
  Add as AddIcon,
  ContentCopy as CopyIcon,
  Check as CheckIcon,
  CalendarMonth as CalendarIcon,
} from "@mui/icons-material";
import { ThemeProvider } from "@mui/material/styles";



// ─── Component ──────────────────────────────────────────────────────────────



const SKUBuilder = () => {
  const [sku, setSku] = useState<SkuState>({
    aa: "",
    bb: "",
    ccc: "",
    ddd: "",
    ee: "",
    ff: "",
  });
  const [copied, setCopied] = useState(false);
  const [rows, setRows] = useState<Array<{ sku: string; description: string }>>([]);
 
  const generatedSku = useMemo(() => buildSku(sku), [sku]);
  const generatedDesc = useMemo(() => buildDescription(sku), [sku]);
  const isReady = !!(sku.bb && sku.ccc && sku.ddd);
 
  const handleCopySku = () => {
    navigator.clipboard.writeText(generatedSku);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
 
  const handleAddRow = () => {
    if (!isReady) return;
    setRows((prev) => [...prev, { sku: generatedSku, description: generatedDesc }]);
    setSku({ aa: "", bb: "", ccc: "", ddd: "", ee: "", ff: "" });
  };
 
  const handleCopyAll = () => {
    const text = rows.map((r) => `${r.sku}\t${r.description}`).join("\n");
    navigator.clipboard.writeText(text);
  };
 
  const set = (key: keyof SkuState) => (val: string) =>
    setSku((prev) => ({ ...prev, [key]: val }));
 
  const segments = [
    { label: "AA", value: sku.aa },
    { label: "BB", value: sku.bb },
    { label: "CCC", value: sku.ccc },
    { label: "DDD", value: sku.ddd },
    { label: "EE", value: sku.ee },
    { label: "FF", value: sku.ff },
  ];
 
  const selectFields = [
    { label: "AA — Channel", key: "aa" as keyof SkuState, options: { AM: "Aftermarket good", FG: "Finished Good" }, placeholder: "Optional…" },
    { label: "BB — Category", key: "bb" as keyof SkuState, options: SEGMENT_BB_CATEGORY, placeholder: "Select…" },
    { label: "CCC — Family", key: "ccc" as keyof SkuState, options: SEGMENT_CCC_FAMILY, placeholder: "Select…" },
    { label: "DDD — Part Type", key: "ddd" as keyof SkuState, options: SEGMENT_DDD_TYPE, placeholder: "Select…" },
    { label: "EE — Size/Variant", key: "ee" as keyof SkuState, options: SEGMENT_EE_SIZE, placeholder: "Optional…" },
    { label: "FF — Color/Finish", key: "ff" as keyof SkuState, options: SEGMENT_FF_COLOR, placeholder: "Optional…" },
  ];
 
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
        {/* Nav */}
        <Box sx={{ maxWidth: 960, mx: "auto", px: 3, py: 5 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 500 }}
            color="text.primary"
          >
            SKU Builder
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Select each segment to generate a part number and description. Click{" "}
            <strong>Add Row to Table</strong> to queue multiple SKUs, then{" "}
            <strong>Copy All Rows</strong> to paste directly into Excel.
          </Typography>

          {/* Builder Card */}
          <Paper
            variant="outlined"
            sx={{ mt: 3, borderRadius: 2, overflow: "hidden" }}
          >
            {/* SKU Preview Bar */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                bgcolor: "#fafafa",
                px: 3,
                py: 2,
                borderBottom: "1px solid #f5f5f5",
              }}
            >
              <Stack
                direction="row"
                sx={{ alignItems: "center" }}
                spacing={1.5}
                component={Box}
              >
                {segments.map((seg, i) => (
                  <Stack
                    key={seg.label}
                    direction="row"
                    sx={{ alignItems: "center" }}
                    spacing={1.5}
                    component={Box}
                  >
                    {i > 0 && (
                      <Typography
                        sx={{
                          color: "#d4d4d4",
                          fontWeight: 300,
                          fontSize: "1.1rem",
                        }}
                      >
                        –
                      </Typography>
                    )}
                    <SegmentBadge
                      label={seg.label}
                      value={seg.value}
                      active={!!seg.value}
                    />
                  </Stack>
                ))}
              </Stack>

              <Button
                variant="outlined"
                size="small"
                disabled={!isReady}
                onClick={handleCopySku}
                startIcon={
                  copied ? (
                    <CheckIcon
                      sx={{ fontSize: "0.85rem !important", color: "#16a34a" }}
                    />
                  ) : (
                    <CopyIcon sx={{ fontSize: "0.85rem !important" }} />
                  )
                }
                sx={{
                  fontSize: "0.7rem",
                  color: copied ? "#16a34a" : "text.secondary",
                  borderColor: "#e5e5e5",
                  "&:hover": { borderColor: "#a3a3a3", bgcolor: "#fafafa" },
                  "&.Mui-disabled": { opacity: 0.4 },
                }}
              >
                {copied ? "Copied!" : "Copy SKU"}
              </Button>
            </Box>

            {/* Generated output */}
            {isReady && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 4,
                  bgcolor: "rgba(250,250,250,0.5)",
                  px: 3,
                  py: 1.5,
                  borderBottom: "1px solid #f5f5f5",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "text.secondary",
                    }}
                  >
                    Generated SKU
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "monospace",
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: "text.primary",
                      mt: 0.25,
                    }}
                  >
                    {generatedSku}
                  </Typography>
                </Box>
                {generatedDesc && (
                  <Box>
                    <Typography
                      sx={{
                        fontSize: "0.6rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "text.secondary",
                      }}
                    >
                      Description
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "monospace",
                        fontWeight: 700,
                        fontSize: "1rem",
                        color: "text.primary",
                        mt: 0.25,
                      }}
                    >
                      {generatedDesc}
                    </Typography>
                  </Box>
                )}
              </Box>
            )}

            {/* Segment Selectors */}
            <Box sx={{ px: 3, py: 2.5 }}>
              <Typography
                sx={{
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "text.secondary",
                  mb: 2,
                }}
              >
                New SKU
              </Typography>
              <Grid container spacing={2}>
                {selectFields.map((field) => (
                  <Grid key={field.key} size={{ xs: 6, sm: 4, lg: 2 }} component="div">
                    <SelectField
                      label={field.label}
                      value={sku[field.key]}
                      onChange={set(field.key)}
                      options={field.options}
                      placeholder={field.placeholder}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Add Row Button */}
            <Box sx={{ px: 3, pb: 3 }}>
              <Button
                variant="contained"
                fullWidth
                disabled={!isReady}
                onClick={handleAddRow}
                startIcon={<AddIcon />}
                sx={{
                  bgcolor: "#171717",
                  "&:hover": { bgcolor: "#404040" },
                  "&.Mui-disabled": { bgcolor: "#d4d4d4", color: "white" },
                  py: 1.25,
                  fontSize: "0.875rem",
                }}
              >
                Add Row to Table
              </Button>
            </Box>
          </Paper>

          {/* Rows Table */}
          <Paper
            variant="outlined"
            sx={{ mt: 3, borderRadius: 2, overflow: "hidden" }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                px: 3,
                py: 2,
                borderBottom: "1px solid #f5f5f5",
              }}
            >
              <Typography variant="body2" sx={{fontWeight: 600}} color="text.primary">
                SKU Rows
              </Typography>
              <Button
                variant="outlined"
                size="small"
                disabled={rows.length === 0}
                onClick={handleCopyAll}
                startIcon={<CopyIcon sx={{ fontSize: "0.85rem !important" }} />}
                sx={{
                  fontSize: "0.7rem",
                  color: "text.secondary",
                  borderColor: "#e5e5e5",
                  "&:hover": { borderColor: "#a3a3a3", bgcolor: "#fafafa" },
                  "&.Mui-disabled": { opacity: 0.4 },
                }}
              >
                Copy All Rows
              </Button>
            </Box>

            {rows.length === 0 ? (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  py: 8,
                  color: "text.secondary",
                }}
              >
                <CalendarIcon sx={{ fontSize: 40, mb: 1.5, opacity: 0.4 }} />
                <Typography variant="body2">
                  No SKUs yet. Build one above and click Add Row.
                </Typography>
              </Box>
            ) : (
              <Table size="small">
                <TableHead>
                  <TableRow
                    sx={{ "& th": { borderBottom: "1px solid #f5f5f5" } }}
                  >
                    {["#", "Part Number (SKU)", "Description", ""].map((h) => (
                      <TableCell
                        key={h}
                        sx={{
                          fontSize: "0.6rem",
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "text.secondary",
                          py: 1.25,
                        }}
                      >
                        {h}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row, i) => (
                    <TableRow
                      key={i}
                      sx={{
                        "&:hover": { bgcolor: "#fafafa" },
                        "& td": { borderBottom: "1px solid #fafafa" },
                      }}
                    >
                      <TableCell
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.8rem",
                          width: 40,
                        }}
                      >
                        {i + 1}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "monospace",
                          fontWeight: 700,
                          fontSize: "0.8rem",
                          color: "text.primary",
                        }}
                      >
                        {row.sku}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: "monospace",
                          fontSize: "0.8rem",
                          color: "text.secondary",
                        }}
                      >
                        {row.description || "—"}
                      </TableCell>
                      <TableCell align="right">
                        <Button
                          size="small"
                          onClick={() =>
                            setRows((prev) => prev.filter((_, j) => j !== i))
                          }
                          sx={{
                            fontSize: "0.7rem",
                            color: "#d4d4d4",
                            minWidth: 0,
                            "&:hover": {
                              color: "#ef4444",
                              bgcolor: "transparent",
                            },
                          }}
                        >
                          Remove
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Paper>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
export default SKUBuilder