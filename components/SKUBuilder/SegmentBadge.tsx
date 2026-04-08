
 
import {
    Box,
    Typography,
  } from "@mui/material";


const SegmentBadge = ({
    label,
    value,
    active,
  }: {
    label: string;
    value: string;
    active: boolean;
  }) => {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0.25,
          opacity: active ? 1 : 0.3,
          transition: "opacity 0.2s",
        }}
      >
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: "1rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: active ? "text.primary" : "text.secondary",
          }}
        >
          {value || label}
        </Typography>
        <Typography
          sx={{
            fontSize: "0.55rem",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "text.secondary",
          }}
        >
          {label}
        </Typography>
      </Box>
    );
  }
   
  export default SegmentBadge