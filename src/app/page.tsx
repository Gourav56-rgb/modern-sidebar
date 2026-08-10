"use client"

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import AppShell from "@/components/AppShell";
import { tokens } from "@/app/theme";

function StatCard({label, value, delta}: {label: string; value: string; delta: string}) {
  return (
    <Box
      sx={{
        flex: "1 1 200px",
        bgcolor: tokens.surface,
        border: `1px solid ${tokens.border}`,
        borderRadius: "14px",
        p: 2.5
      }}
    >
      <Typography sx={{fontSize: 12.5, color: tokens.textMuted, md: 1}}>{label}</Typography>
      <Typography sx={{fontFamily: '"Space Grotesk", sans-serif', fontSize: 26, fontWeight: 600}}>{value}</Typography>
      <Typography sx={{fontSize: 12.5, color: tokens.accent2, mt: 0.5}}>{delta}</Typography>
    </Box>
  )
}

export default function Home() {
  return (
    <AppShell>
      <Typography
        variant="h4"
        sx={{fontWeight: 600, mb: 0.5, color: tokens.textPrimary, fontSize: {xs: 22, md: 28}}}
      >
        Overview
      </Typography>
      <Typography sx={{color: tokens.textMuted, mb: 3, fontSize: 14}}>
        Welcome - here's what's happening across your workspace
      </Typography>

      <Stack direction="row" sx={{flexWrap: "wrap", gap: 2, mb: 3}}> 
        <StatCard label="Active users" value="8000" delta="+15% this week"/> 
        <StatCard label="MRP" value="₹50K" delta="+90% this week"/>
        <StatCard label="Increment" value="5%" delta="+80% this week"/> 
      </Stack>

      <Box
        sx={{
          bgcolor: tokens.surface,
          border: `1px solid ${tokens.border}`,
          borderRadius: "14px",
          p: 3,
          minHeight: 320,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: tokens.textMuted,
          fontSize: 13.5
        }}
      >
        Resize the browser to see the sidebar collapse into an off-canvas drawer on mobile,
        and click the chevron to collapse the rail into icon-only mode on desktop.
      </Box>
    </AppShell>
  );
}
