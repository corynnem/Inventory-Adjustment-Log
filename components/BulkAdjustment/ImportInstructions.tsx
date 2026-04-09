"use client";

import { Box, Typography, Paper, Stack } from "@mui/material";
import { Info as InfoIcon } from "@mui/icons-material";

const ImportInstructions = () => {
  const steps = [
    {
      label: "Go to Import CSV",
      detail: "In NetSuite: Setup → Import/Export → Import CSV Records",
    },
    { label: "Import Type", detail: "Select: Transactions" },
    { label: "Record Type", detail: "Select: Inventory Adjustment" },
    { label: "Character Encoding", detail: "Select: Western (Windows 1252)" },
    { label: "CSV Column Delimiter", detail: "Select: Comma" },
    {
      label: "Upload CSV File",
      detail:
        "Upload the CSV file exported from this tool, then click Next and map fields as needed.",
    },
  ];

  return (
    <Paper
      variant="outlined"
      sx={{ mt: 3, borderRadius: 2, overflow: "hidden" }}
    >
      <Box
        sx={{
          px: 3,
          py: 2,
          borderBottom: "1px solid #f5f5f5",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <InfoIcon sx={{ fontSize: 16, color: "text.secondary" }} />
        <Typography variant="body2"  sx={{ fontWeight: 600 }} color="text.primary">
          How to Import into NetSuite
        </Typography>
      </Box>
      <Box sx={{ px: 3, py: 2.5 }}>
        <Stack spacing={0}>
          {steps.map((step, i) => (
            <Box
              key={i}
              sx={{ display: "flex", gap: 2, pb: i < steps.length - 1 ? 2 : 0 }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    bgcolor: "#171717",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </Box>
                {i < steps.length - 1 && (
                  <Box
                    sx={{ width: 1, flex: 1, bgcolor: "#e5e5e5", mt: 0.5 }}
                  />
                )}
              </Box>
              <Box sx={{ pb: 0.5 }}>
                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "text.primary",
                  }}
                >
                  {step.label}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    color: "text.secondary",
                    mt: 0.25,
                  }}
                >
                  {step.detail}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>
      </Box>
    </Paper>
  );
};

export default ImportInstructions;
