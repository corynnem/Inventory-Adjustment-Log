"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Snackbar from "@mui/material/Snackbar";
import { SnackBarEvents, Tabs } from "@/types";
import Alert from "@mui/material/Alert";

import BulkInventoryAdjustment from "@/components/BulkAdjustment/BulkAdjustment";
import InventoryAdjustment from "@/components/InventoryAdjustment/InventoryAdjustment";
import SKUBuilder from "@/components/SKUBuilder/SKUBuilder";

export default function HomePage() {
  const [currentTab, setCurrentTab] = useState(Tabs.InventoryAdjustment)

  const [snack, setSnack] = useState<{
    open: boolean;
    message: string;
    severity: SnackBarEvents;
  }>({
    open: false,
    message: "",
    severity: SnackBarEvents.Success,
  });

  const PageView = (() => {
    switch (currentTab) {
      case Tabs.InventoryAdjustment:
        return <InventoryAdjustment setSnack={setSnack} />;
        break;
      case Tabs.BulkAdjustment:
        return <BulkInventoryAdjustment />;
        break;
      case Tabs.SKUBuilder:
        return <SKUBuilder />;
    }
  })();


  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* App Bar */}
      <Box
        component="header"
        sx={{
          bgcolor: "primary.main",
          color: "#fff",
          px: 4,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          position: "sticky",
          top: 0,
          zIndex: 100,
          gap: "5%",
        }}
      >
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: "0.8125rem",
            fontWeight: 800,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: 0.9,
          }}
        >
          SILCA
        </Typography>
        ·
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: "0.8125rem",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: 0.9,
            "&:hover": { cursor: "pointer" },
            backgroundColor:
              currentTab === Tabs.InventoryAdjustment ? "grey" : "transparent",
            padding: "1px 5px",
            borderRadius: "5px",
          }}
          onClick={() => setCurrentTab(Tabs.InventoryAdjustment)}
        >
          Inventory Adjustment
        </Typography>
        ·
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: "0.8125rem",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: 0.9,
            "&:hover": { cursor: "pointer" },
            backgroundColor:
              currentTab === Tabs.BulkAdjustment ? "grey" : "transparent",
            padding: "1px 5px",
            borderRadius: "5px",
          }}
          onClick={() => setCurrentTab(Tabs.BulkAdjustment)}
        >
          Bulk Inventory Adjustment
        </Typography>
        ·
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: "0.8125rem",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: 0.9,
            "&:hover": { cursor: "pointer" },
            backgroundColor:
              currentTab === Tabs.SKUBuilder ? "grey" : "transparent",
            padding: "1px 5px",
            borderRadius: "5px",
          }}
          onClick={() => setCurrentTab(Tabs.SKUBuilder)}
        >
          SKU Builder
        </Typography>
      </Box>

      {PageView}

      <Snackbar
        open={snack.open}
        autoHideDuration={2800}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snack.severity}
          variant="filled"
          sx={{ borderRadius: 99, fontSize: "0.8125rem" }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
