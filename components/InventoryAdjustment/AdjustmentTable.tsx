"use client";

import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Chip from "@mui/material/Chip";
import DeleteOutlineIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import type { AdjustmentRow } from "@/types";
import { formatDate } from "@/utils/formatDate";

interface Props {
  rows: AdjustmentRow[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onCopyAll: () => void;
}

const COLUMNS = ["Part Number", "Description", "Inventory +/−", "Completed Y/N", "Date Requested", "Urgency", "Reason", ""];

export default function AdjustmentTable({ rows, onDelete, onClearAll, onCopyAll }: Props) {
  return (
    <Paper
      variant="outlined"
      sx={{ borderColor: "divider", overflow: "hidden" }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2.5,
          py: 1.5,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Adjustment Rows
          </Typography>
          {rows.length > 0 && (
            <Chip
              label={`${rows.length} ${
                rows.length === 1 ? "entry" : "entries"
              }`}
              size="small"
              sx={{ height: 20, fontSize: "0.7rem" }}
            />
          )}
        </Box>
        <Box sx={{ display: "flex", gap: 1 }}>
          {rows.length > 0 && (
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              startIcon={<DeleteSweepIcon fontSize="small" />}
              onClick={onClearAll}
              sx={{
                borderColor: "divider",
                color: "text.secondary",
                fontSize: "0.75rem",
              }}
            >
              Clear All
            </Button>
          )}
          <Button
            size="small"
            variant="contained"
            startIcon={<ContentCopyIcon fontSize="small" />}
            onClick={onCopyAll}
            disabled={rows.length === 0}
            sx={{ fontSize: "0.75rem" }}
          >
            Copy All Rows
          </Button>
        </Box>
      </Box>

      {rows.length === 0 ? (
        <Box sx={{ py: 7, textAlign: "center" }}>
          <Inventory2OutlinedIcon
            sx={{ fontSize: 36, color: "text.disabled", mb: 1 }}
          />
          <Typography variant="body2" color="text.disabled">
            No rows yet. Fill in the form above and click Add Row.
          </Typography>
        </Box>
      ) : (
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                {COLUMNS.map((col) => (
                  <TableCell key={col}>{col}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id} hover>
                  {/* SKU */}
                  <TableCell>
                    <Typography
                      sx={{
                        fontFamily: "monospace",
                        fontSize: "0.75rem",
                        color: "text.secondary",
                      }}
                    >
                      {row.sku}
                    </Typography>
                  </TableCell>
                  {/* Description */}
                  <TableCell sx={{ maxWidth: 260 }}>
                    <Typography variant="body2" sx={{ lineHeight: 1.35 }}>
                      {row.description}
                    </Typography>
                  </TableCell>
                  {/* Quantity */}
                  <TableCell align="center">
                    <Typography
                      sx={{
                        fontFamily: "monospace",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: row.quantity > 0 ? "#2d7a4f" : "#c0392b",
                      }}
                    >
                      {row.quantity > 0 ? `+${row.quantity}` : row.quantity}
                    </Typography>
                  </TableCell>
                  {/* Completed Y/N */}
                  <TableCell />
                  {/* Date Requested */}
                  <TableCell>
                    <Typography
                      sx={{ fontFamily: "monospace", fontSize: "0.75rem" }}
                    >
                      {formatDate(row.dateRequested)}
                    </Typography>
                  </TableCell>
                  {/* Urgency */}
                  <TableCell />
                  {/* Reason */}
                  <TableCell>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontWeight: 500 }}
                    >
                      {row.reason}
                    </Typography>
                  </TableCell>
                  <TableCell align="right" sx={{ pr: 1 }}>
                    <IconButton
                      size="small"
                      onClick={() => onDelete(row.id)}
                      sx={{
                        color: "error.light",
                        "&:hover": { bgcolor: "error.50" },
                      }}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
}
