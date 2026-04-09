"use client";

import { useState, useCallback, useRef } from "react";
import { theme } from "@/theme";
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
  Select,
  MenuItem,
  FormControl,
  TextField,
  Stepper,
  Step,
  StepLabel,
  Alert,
  IconButton,
} from "@mui/material";
import {
  UploadFile as UploadIcon,
  Download as DownloadIcon,
  CheckCircle as CheckIcon,
  TableChart as TableIcon,
  Delete as DeleteIcon,
  ArrowForward as ArrowIcon,
} from "@mui/icons-material";
import { ThemeProvider } from "@mui/material/styles";
import { BulkAdjustmentRow } from "@/types";
import ImportInstructions from "./ImportInstructions";
import SectionLabel from "./SectionLabel";
import FieldLabel from "./FieldLabel";

import {
  buildNetsuiteRows,
  parseExcelToRows,
  todayISO,
  exportXLSX,
  exportCSV,
  ADJUSTMENT_ACCOUNTS,
  ADJUSTMENT_REASONS, 
  LOCATIONS
} from "./helpers";

const BulkInventoryAdjustment = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [sourceRows, setSourceRows] = useState<BulkAdjustmentRow[]>([]);
  const [parseError, setParseError] = useState<string>("");
  const [step, setStep] = useState(0); // 0=upload, 1=configure, 2=preview

  const [header, setHeader] = useState({
    internalId: "",
    tranId: "",
    reason: "",
    account: "51050 Cost of Goods Sold : Inventory Adjustment",
  });

  const [editedRows, setEditedRows] = useState<BulkAdjustmentRow[]>([]);

  const nsRows = buildNetsuiteRows(
    editedRows.length ? editedRows : sourceRows,
    header
  );

  const handleFileDrop = useCallback(async (f: File) => {
    setParseError("");
    setFile(f);
    try {
      const rows = await parseExcelToRows(f);
      if (rows.length === 0) {
        setParseError(
          "No data rows found. Make sure the sheet has headers and at least one data row with an Item/SKU column."
        );
        return;
      }
      setSourceRows(rows);
      setEditedRows(rows.map((r) => ({ ...r })));
      setStep(1);
    } catch {
      setParseError(
        "Could not parse file. Make sure it's a valid .xlsx or .csv file."
      );
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFileDrop(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) handleFileDrop(f);
  };

  const headerReady = header.reason && header.account;

  const updateRow = (
    i: number,
    field: keyof BulkAdjustmentRow,
    value: string | number
  ) => {
    setEditedRows((prev) =>
      prev.map((r, j) => (j === i ? { ...r, [field]: value } : r))
    );
  };

  const removeRow = (i: number) => {
    setEditedRows((prev) => prev.filter((_, j) => j !== i));
  };

  const filename = `SILCA_InvAdj_${todayISO()}`;

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
        {/* Nav */}
        <AppBar
          position="static"
          sx={{ bgcolor: "#171717", boxShadow: "none" }}
        >
          <Toolbar variant="dense" sx={{ gap: 2, minHeight: 44 }}>
            <Typography
              sx={{
                color: "white",
                fontWeight: 700,
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
              }}
            >
              SILCA
            </Typography>
            <Box
              sx={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                bgcolor: "#525252",
              }}
            />
            <Typography
              sx={{
                color: "#737373",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
              }}
            >
              INVENTORY ADJUSTMENT
            </Typography>
            <Box
              sx={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                bgcolor: "#525252",
              }}
            />
            <Chip
              label="BULK INVENTORY ADJUSTMENT"
              size="small"
              sx={{
                bgcolor: "#404040",
                color: "white",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                height: 22,
              }}
            />
            <Box
              sx={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                bgcolor: "#525252",
              }}
            />
            <Typography
              sx={{
                color: "#737373",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
              }}
            >
              SKU BUILDER
            </Typography>
          </Toolbar>
        </AppBar>

        <Box sx={{ maxWidth: 1100, mx: "auto", px: 3, py: 5 }}>
          {/* Header */}
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", alignItems: 'flex-start' }}
            component="div"
          >
            <Box>
              <Typography variant="h5" color="text.primary" sx={{ fontWeight: 700 }} component="h5">
                Bulk Inventory Adjustment
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                Upload your inventory adjustment log, configure header fields,
                preview, then export a NetSuite-ready CSV.
              </Typography>
            </Box>
            {step === 2 && (
              <Stack direction="row" sx={{ gap: 1 }} component={Box}>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<DownloadIcon />}
                  onClick={() => exportXLSX(nsRows, `${filename}.xlsx`)}
                  sx={{
                    fontSize: "0.75rem",
                    borderColor: "#e5e5e5",
                    color: "text.secondary",
                    "&:hover": { borderColor: "#a3a3a3" },
                  }}
                >
                  Export XLSX
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<DownloadIcon />}
                  onClick={() => exportCSV(nsRows, `${filename}.csv`)}
                  sx={{
                    fontSize: "0.75rem",
                    bgcolor: "#171717",
                    "&:hover": { bgcolor: "#404040" },
                  }}
                >
                  Export CSV for NetSuite
                </Button>
              </Stack>
            )}
          </Stack>

          {/* Stepper */}
          <Box sx={{ mt: 3, mb: 3 }}>
            <Stepper
              activeStep={step}
              sx={{ "& .MuiStepLabel-label": { fontSize: "0.75rem" } }}
            >
              {["Upload File", "Configure Header", "Preview & Export"].map(
                (label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                )
              )}
            </Stepper>
          </Box>

          {/* ── STEP 0: Upload ── */}
          {step === 0 && (
            <>
              <Paper
                variant="outlined"
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current?.click()}
                sx={{
                  borderRadius: 2,
                  borderStyle: "dashed",
                  borderColor: "#d4d4d4",
                  bgcolor: "white",
                  cursor: "pointer",
                  p: 6,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 1.5,
                  transition: "border-color 0.2s, background 0.2s",
                  "&:hover": { borderColor: "#a3a3a3", bgcolor: "#fafafa" },
                }}
              >
                <UploadIcon sx={{ fontSize: 40, color: "#a3a3a3" }} />
                <Typography color="text.primary" sx={{ fontWeight: 600 }}>
                  Drop your inventory adjustment Excel or CSV here
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  or click to browse — .xlsx, .xls, .csv supported
                </Typography>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />
              </Paper>

              {parseError && (
                <Alert severity="error" sx={{ mt: 2, fontSize: "0.8rem" }}>
                  {parseError}
                </Alert>
              )}

              {/* Column mapping guide */}
              <Paper
                variant="outlined"
                sx={{ mt: 3, borderRadius: 2, overflow: "hidden" }}
              >
                <Box sx={{ px: 3, py: 2, borderBottom: "1px solid #f5f5f5" }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Expected Column Names
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    The app will try to auto-map these columns from your
                    spreadsheet. Column names are case-insensitive.
                  </Typography>
                </Box>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {[
                        "NetSuite Field",
                        "Accepted Column Names in Your Sheet",
                        "Required",
                      ].map((h) => (
                        <TableCell
                          key={h}
                          sx={{
                            fontSize: "0.6rem",
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: "text.secondary",
                          }}
                        >
                          {h}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[
                      ["Item", "Item, SKU, Part Number, PartNo", "✓"],
                      ["Line", "Line", "auto"],
                      ["Breakdown", "Breakdown, Memo, Notes, Description", ""],
                      ["Location", "Location, Loc", ""],
                      [
                        "Adjust Qty By",
                        "Adjust Qty By, AdjustQtyBy, Qty, Quantity, Inventory +/-",
                        "✓",
                      ],
                      [
                        "New Quantity",
                        "New Quantity, NewQuantity, New Qty",
                        "",
                      ],
                    ].map(([field, cols, req]) => (
                      <TableRow
                        key={field}
                        sx={{ "&:hover": { bgcolor: "#fafafa" } }}
                      >
                        <TableCell
                          sx={{
                            fontFamily: "monospace",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                          }}
                        >
                          {field}
                        </TableCell>
                        <TableCell
                          sx={{ fontSize: "0.75rem", color: "text.secondary" }}
                        >
                          {cols}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: "0.75rem",
                            color: req === "✓" ? "#16a34a" : "text.secondary",
                            fontWeight: req === "✓" ? 700 : 400,
                          }}
                        >
                          {req}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Paper>

              <ImportInstructions />
            </>
          )}

          {/* ── STEP 1: Configure ── */}
          {step === 1 && (
            <>
              <Paper
                variant="outlined"
                sx={{ borderRadius: 2, overflow: "hidden" }}
              >
                <Box
                  sx={{
                    px: 3,
                    py: 2,
                    borderBottom: "1px solid #f5f5f5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <SectionLabel>Transaction Header</SectionLabel>
                    <Typography variant="caption" color="text.secondary">
                      These fields apply to the entire batch.{" "}
                      <strong>{editedRows.length} rows</strong> loaded from{" "}
                      <strong>{file?.name}</strong>.
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ px: 3, py: 2.5 }}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    <Box>
                      <FieldLabel>
                        Internal ID{" "}
                        <Typography
                          component="span"
                          sx={{ fontSize: "0.6rem", color: "#a3a3a3" }}
                        >
                          (optional)
                        </Typography>
                      </FieldLabel>
                      <TextField
                        fullWidth
                        size="small"
                        value={header.internalId}
                        onChange={(e) =>
                          setHeader((h) => ({
                            ...h,
                            internalId: e.target.value,
                          }))
                        }
                        placeholder="Leave blank for new record"
                        sx={{
                          "& input": {
                            fontFamily: "monospace",
                            fontSize: "0.8rem",
                          },
                        }}
                      />
                    </Box>
                    <Box>
                      <FieldLabel>
                        Tran ID / Reference{" "}
                        <Typography
                          component="span"
                          sx={{ fontSize: "0.6rem", color: "#a3a3a3" }}
                        >
                          (optional)
                        </Typography>
                      </FieldLabel>
                      <TextField
                        fullWidth
                        size="small"
                        value={header.tranId}
                        onChange={(e) =>
                          setHeader((h) => ({ ...h, tranId: e.target.value }))
                        }
                        placeholder="e.g. INV-ADJ-2026-001"
                        sx={{
                          "& input": {
                            fontFamily: "monospace",
                            fontSize: "0.8rem",
                          },
                        }}
                      />
                    </Box>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <FieldLabel>Tran Date</FieldLabel>
                    <TextField
                      size="small"
                      value={todayISO()}
                      disabled
                      sx={{
                        "& input": {
                          fontFamily: "monospace",
                          fontSize: "0.8rem",
                        },
                      }}
                      helperText="Always set to today's date (YYYY-MM-DD)"
                    />
                  </Box>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 2,
                    }}
                  >
                    <Box>
                      <FieldLabel>
                        Inventory Adjustment Reason{" "}
                        <Typography
                          component="span"
                          sx={{ color: "#ef4444", fontSize: "0.65rem" }}
                        >
                          *
                        </Typography>
                      </FieldLabel>
                      <FormControl fullWidth size="small">
                        <Select
                          value={header.reason}
                          onChange={(e) =>
                            setHeader((h) => ({ ...h, reason: e.target.value }))
                          }
                          displayEmpty
                          sx={{ fontFamily: "monospace", fontSize: "0.8rem" }}
                        >
                          <MenuItem value="">
                            <em style={{ color: "#a3a3a3" }}>Select reason…</em>
                          </MenuItem>
                          {ADJUSTMENT_REASONS.map((r) => (
                            <MenuItem
                              key={r}
                              value={r}
                              sx={{ fontSize: "0.8rem" }}
                            >
                              {r}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                    <Box>
                      <FieldLabel>
                        Adjustment Account{" "}
                        <Typography
                          component="span"
                          sx={{ color: "#ef4444", fontSize: "0.65rem" }}
                        >
                          *
                        </Typography>
                      </FieldLabel>
                      <FormControl fullWidth size="small">
                        <Select
                          value={header.account}
                          onChange={(e) =>
                            setHeader((h) => ({
                              ...h,
                              account: e.target.value,
                            }))
                          }
                          sx={{ fontFamily: "monospace", fontSize: "0.75rem" }}
                        >
                          {ADJUSTMENT_ACCOUNTS.map((a) => (
                            <MenuItem
                              key={a}
                              value={a}
                              sx={{
                                fontSize: "0.75rem",
                                fontFamily: "monospace",
                              }}
                            >
                              {a}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                  </Box>
                </Box>
              </Paper>

              {/* Editable row preview */}
              <Paper
                variant="outlined"
                sx={{ mt: 3, borderRadius: 2, overflow: "hidden" }}
              >
                <Box sx={{ px: 3, py: 2, borderBottom: "1px solid #f5f5f5" }}>
                  <SectionLabel>Review & Edit Rows</SectionLabel>
                  <Typography variant="caption" color="text.secondary">
                    Review the auto-mapped data. Edit any row before generating
                    the CSV. Location and Breakdown can be set per-line here.
                  </Typography>
                </Box>
                <Box sx={{ overflowX: "auto" }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow
                        sx={{ "& th": { borderBottom: "1px solid #f5f5f5" } }}
                      >
                        {[
                          "#",
                          "Item (SKU)",
                          "Breakdown",
                          "Location",
                          "Adjust Qty By",
                          "New Qty",
                          "",
                        ].map((h) => (
                          <TableCell
                            key={h}
                            sx={{
                              fontSize: "0.6rem",
                              fontWeight: 700,
                              letterSpacing: "0.1em",
                              textTransform: "uppercase",
                              color: "text.secondary",
                              py: 1.25,
                              whiteSpace: "nowrap",
                            }}
                          >
                            {h}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {editedRows.map((row, i) => (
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
                              fontSize: "0.75rem",
                              width: 36,
                            }}
                          >
                            {i + 1}
                          </TableCell>
                          <TableCell
                            sx={{
                              fontFamily: "monospace",
                              fontWeight: 700,
                              fontSize: "0.8rem",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {row.item}
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              value={row.breakdown}
                              onChange={(e) =>
                                updateRow(i, "breakdown", e.target.value)
                              }
                              sx={{
                                minWidth: 160,
                                "& input": { fontSize: "0.75rem" },
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <FormControl size="small" sx={{ minWidth: 180 }}>
                              <Select
                                value={row.location}
                                onChange={(e) =>
                                  updateRow(i, "location", e.target.value)
                                }
                                displayEmpty
                                sx={{ fontSize: "0.75rem" }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: "#a3a3a3" }}>Select…</em>
                                </MenuItem>
                                {LOCATIONS.map((l) => (
                                  <MenuItem
                                    key={l}
                                    value={l}
                                    sx={{ fontSize: "0.75rem" }}
                                  >
                                    {l}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              type="number"
                              value={row.adjustQtyBy}
                              onChange={(e) =>
                                updateRow(
                                  i,
                                  "adjustQtyBy",
                                  Number(e.target.value)
                                )
                              }
                              sx={{
                                width: 90,
                                "& input": {
                                  fontSize: "0.75rem",
                                  fontFamily: "monospace",
                                },
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              type="number"
                              value={row.newQuantity}
                              onChange={(e) =>
                                updateRow(
                                  i,
                                  "newQuantity",
                                  Number(e.target.value)
                                )
                              }
                              sx={{
                                width: 90,
                                "& input": {
                                  fontSize: "0.75rem",
                                  fontFamily: "monospace",
                                },
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <IconButton
                              size="small"
                              onClick={() => removeRow(i)}
                              sx={{
                                color: "#d4d4d4",
                                "&:hover": { color: "#ef4444" },
                              }}
                            >
                              <DeleteIcon sx={{ fontSize: 16 }} />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Box>
              </Paper>

              <Stack direction="row" sx={{ mt: 3, gap: 2 }} >
                <Button
                  variant="outlined"
                  onClick={() => {
                    setStep(0);
                    setFile(null);
                    setSourceRows([]);
                    setEditedRows([]);
                  }}
                  sx={{ borderColor: "#e5e5e5", color: "text.secondary" }}
                >
                  ← Start Over
                </Button>
                <Button
                  variant="contained"
                  disabled={!headerReady || editedRows.length === 0}
                  onClick={() => setStep(2)}
                  endIcon={<ArrowIcon />}
                  sx={{
                    bgcolor: "#171717",
                    "&:hover": { bgcolor: "#404040" },
                    "&.Mui-disabled": { bgcolor: "#d4d4d4", color: "white" },
                  }}
                >
                  Preview NetSuite CSV
                </Button>
              </Stack>
            </>
          )}

          {/* ── STEP 2: Preview ── */}
          {step === 2 && (
            <>
              <Alert
                severity="success"
                icon={<CheckIcon />}
                sx={{ mb: 3, fontSize: "0.8rem" }}
              >
                <strong>{nsRows.length} rows</strong> ready for NetSuite import.
                Export the CSV below, then follow the import instructions.
              </Alert>

              <Paper
                variant="outlined"
                sx={{ borderRadius: 2, overflow: "hidden" }}
              >
                <Box
                  sx={{
                    px: 3,
                    py: 2,
                    borderBottom: "1px solid #f5f5f5",
                    display: "flex",
                    gap: 1,
                    alignItems: "center",
                  }}
                >
                  <TableIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    CSV Preview
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ ml: 1 }}
                  >
                    Tran Date: {todayISO()} · Account: {header.account} ·
                    Reason: {header.reason}
                  </Typography>
                </Box>
                <Box sx={{ overflowX: "auto" }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow
                        sx={{
                          "& th": {
                            borderBottom: "1px solid #f5f5f5",
                            whiteSpace: "nowrap",
                          },
                        }}
                      >
                        {Object.keys(nsRows[0] ?? {}).map((h) => (
                          <TableCell
                            key={h}
                            sx={{
                              fontSize: "0.6rem",
                              fontWeight: 700,
                              letterSpacing: "0.1em",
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
                      {nsRows.map((row, i) => (
                        <TableRow
                          key={i}
                          sx={{
                            "&:hover": { bgcolor: "#fafafa" },
                            "& td": { borderBottom: "1px solid #fafafa" },
                          }}
                        >
                          {Object.values(row).map((v, j) => (
                            <TableCell
                              key={j}
                              sx={{
                                fontFamily: "monospace",
                                fontSize: "0.75rem",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {String(v)}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Box>
              </Paper>

              <Stack direction="row"  sx={{ mt: 3, gap: 2 }}>
                <Button
                  variant="outlined"
                  onClick={() => setStep(1)}
                  sx={{ borderColor: "#e5e5e5", color: "text.secondary" }}
                >
                  ← Back to Edit
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={() => exportXLSX(nsRows, `${filename}.xlsx`)}
                  sx={{
                    borderColor: "#e5e5e5",
                    color: "text.secondary",
                    "&:hover": { borderColor: "#a3a3a3" },
                  }}
                >
                  Export XLSX
                </Button>
                <Button
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  onClick={() => exportCSV(nsRows, `${filename}.csv`)}
                  sx={{ bgcolor: "#171717", "&:hover": { bgcolor: "#404040" } }}
                >
                  Export CSV for NetSuite
                </Button>
              </Stack>

              <ImportInstructions />
            </>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default BulkInventoryAdjustment;
