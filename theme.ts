import { createTheme } from "@mui/material/styles";
export const theme = createTheme({
    palette: {
      background: { default: "#f0ede8" },
      text: { primary: "#171717", secondary: "#737373" },
    },
    typography: { fontFamily: "'Inter', sans-serif" },
    components: {
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: "none" } },
      },
      MuiButton: {
        styleOverrides: { root: { textTransform: "none", fontWeight: 600 } },
      },
    },
  });
   