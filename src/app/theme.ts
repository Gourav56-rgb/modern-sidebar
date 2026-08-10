"use client";

import { createTheme } from "@mui/material/styles";

export const tokens = {
  bg: "#0B0E14",
  surface: "#12161F",
  surfaceAlt: "#171C27",
  border: "#232838",
  accent: "#7C6CF6",
  accentSoft: "rgba(124, 108, 246, 0.14)",
  accent2: "#33D6B0",
  textPrimary: "#E7E9F2",
  textMuted: "#8A90A6",
};

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: tokens.bg,
      paper: tokens.surface,
    },
    primary: {
      main: tokens.accent,
    },
    secondary: {
      main: tokens.accent2,
    },
    text: {
      primary: tokens.textPrimary,
      secondary: tokens.textMuted,
    },
    divider: tokens.border,
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", sans-serif',
    h1: { fontFamily: '"Space Grotesk", "Inter", sans-serif' },
    h2: { fontFamily: '"Space Grotesk", "Inter", sans-serif' },
    h3: { fontFamily: '"Space Grotesk", "Inter", sans-serif' },
    h4: { fontFamily: '"Space Grotesk", "Inter", sans-serif' },
    h5: { fontFamily: '"Space Grotesk", "Inter", sans-serif' },
    h6: {
      fontFamily: '"Space Grotesk", "Inter", sans-serif',
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
