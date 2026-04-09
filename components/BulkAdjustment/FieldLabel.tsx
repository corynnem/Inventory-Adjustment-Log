import { Typography } from "@mui/material";

const FieldLabel = ({ children }: { children: React.ReactNode }) => {
  return (
    <Typography
      sx={{
        fontSize: "0.65rem",
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "text.secondary",
        mb: 0.5,
      }}
    >
      {children}
    </Typography>
  );
};

export default FieldLabel;
