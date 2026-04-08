"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { ReactNode } from "react";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1a1a18" },
    secondary: { main: "#2d7a4f" },
    background: { default: "#f5f4f0", paper: "#ffffff" },
    text: { primary: "#1a1a18", secondary: "#6b6960" },
  },
  typography: {
    fontFamily: '"DM Sans", "Helvetica Neue", Arial, sans-serif',
    h5: { fontWeight: 600, letterSpacing: "-0.02em" },
    h6: { fontWeight: 600 },
    subtitle2: { fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", fontSize: "0.7rem" },
    body2: { fontSize: "0.8125rem" },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: "none", fontWeight: 500, letterSpacing: "0.01em" },
        contained: ({ ownerState, theme }) => ({
          ...(ownerState.color === 'primary' && {
            // Add your styles for contained primary button here
            backgroundColor: "#1a1a18",
            "&:hover": { backgroundColor: "#333330" },
          }),
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          "& .MuiOutlinedInput-notchedOutline": { borderColor: "#e2e0d8", borderWidth: "1.5px" },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#c8c6bc" },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#1a1a18", borderWidth: "1.5px" },
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        paper: { boxShadow: "0 8px 24px rgba(0,0,0,0.10)", border: "1.5px solid #c8c6bc" },
        option: {
          fontSize: "0.8125rem",
          "&.Mui-focused": { backgroundColor: "#f0efe9 !important" },
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: { "& .MuiTableCell-head": { backgroundColor: "#f0efe9", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b6960" } },
      },
    },
    MuiTableCell: {
      styleOverrides: { root: { borderColor: "#e2e0d8", padding: "10px 14px" } },
    },
    MuiTableRow: {
      styleOverrides: {
        root: { "&:hover td": { backgroundColor: "#fafaf8" }, "&:last-child td": { borderBottom: 0 } },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: "none" } },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 500 } },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 8 } },
    },
  },
});

export default function MuiProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
