"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { motion } from "framer-motion";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";

import { SidebarContent, EXPANDED_WIDTH, COLLAPSED_WIDTH } from "./Sidebar";
import { tokens } from "@/app/theme";

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const [collapsed, setCollpased] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [active, setActive] = React.useState("overview");

  const railWidth = collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  React.useEffect(() => {
    if (isDesktop) setMobileOpen(false);
  }, [isDesktop]);

  const handleSelect = (key: string) => {
    setActive(key);
    if (!isDesktop) setMobileOpen(false);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: tokens.bg }}>
      {isDesktop && (
        <motion.div
          animate={{ width: railWidth }}
          initial={false}
          transition={{ type: "spring", stiffness: 380, damping: 38 }}
          style={{
            flexShrink: 0,
            borderRight: `1px solid ${tokens.border}`,
            background: tokens.surface,
            height: "100vh",
            position: "sticky",
            top: 0,
          }}
        >
          {collapsed ? (
            <Box
              onClick={() => setCollpased(false)}
              sx={{
                position: "absolute",
                top: 22,
                right: -12,
                width: 24,
                height: 24,
                borderRadius: "50%",
                bgcolor: tokens.surfaceAlt,
                border: `1px solid ${tokens.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                zIndex: 2,
                "&:hover": { borderColor: tokens.accent },
              }}
            >
              <MenuRoundedIcon sx={{ fontSize: 13, color: tokens.textMuted }} />
            </Box>
          ) : null}

          <SidebarContent
            collapsed={collapsed}
            onToggleCollapse={() => setCollpased((c) => !c)}
            active={active}
            onSelect={handleSelect}
            instanceId="desktop-rail"
          />
        </motion.div>
      )}

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          root: { keepMounted: true },
          paper: {
            sx: {
              width: 280,
              bgcolor: tokens.surface,
              borderRight: `1px solid ${tokens.border}`,
            },
          },
        }}
      >
        <SidebarContent
          collapsed={collapsed}
          active={active}
          onSelect={handleSelect}
          showCollapseControl={false}
          instanceId="mobile-drawer"
        />
      </Drawer>

      <Box
        sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}
      >
        {!isDesktop && (
          <AppBar
            position="sticky"
            elevation={0}
            sx={{
              bgcolor: tokens.surface,
              borderBottom: `1px solid ${tokens.border}`,
              color: tokens.textPrimary,
            }}
          >
            <Toolbar sx={{ gap: 1 }}>
              <IconButton
                edge="start"
                onClick={() => setMobileOpen(true)}
                sx={{ color: tokens.textPrimary }}
              >
                <MenuRoundedIcon />
              </IconButton>
              <Typography
                sx={{
                  flex: 1,
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 600,
                }}
              >
                Gourav
              </Typography>
              <IconButton sx={{ color: tokens.textMuted }}>
                <NotificationsNoneRoundedIcon fontSize="small" />
              </IconButton>
            </Toolbar>
          </AppBar>
        )}

        <Box sx={{ flex: 1, p: { xs: 2.5, sm: 3, md: 4 } }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default AppShell;
