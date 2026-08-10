import Box from "@mui/material/Box";
import { tokens } from "@/app/theme";

export function BrandMark() {
  return (
    <Box
      sx={{
        width: 34,
        height: 34,
        flexShrink: 0,
        borderRadius: "9px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: '"Space Grotesk", sans-serif',
        fontWeight: 700,
        fontSize: 15,
        color: "#0B0E14",
        background: `linear-gradient(135deg, ${tokens.accent2} 0%, ${tokens.accent} 100%)`,
        boxShadow: `0 0 0 1px ${tokens.border}, 0 6px 16px -4px rgba(124, 108, 246, 0.5)`,
      }}
    >
      G
    </Box>
  );
}
