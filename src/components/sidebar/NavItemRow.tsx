import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import { motion } from "framer-motion";
import { tokens } from "@/app/theme";
import type { NavItem } from "./data";

const NavItemRow = ({
  item,
  isActive,
  collapsed,
  onSelect,
  instanceId,
}: {
  item: NavItem;
  isActive: boolean;
  collapsed: boolean;
  onSelect: (key: string) => void;
  instanceId: string;
}) => {
  const row = (
    <Box
      onClick={() => onSelect(item.key)}
      sx={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: 1.25,
        px: 1.25,
        py: collapsed ? 1 : 0.9,
        borderRadius: "9px",
        cursor: "pointer",
        justifyContent: collapsed ? "center" : "flex-start",
        color: isActive ? tokens.textPrimary : tokens.textMuted,
        "&:hover": {
          color: tokens.textPrimary,
          bgcolor: isActive ? "transparent" : tokens.surfaceAlt,
        },
        "&:hover .active-pill": {
          background: isActive ? "rgba(124, 108, 246, 0.26)" : undefined,
          boxShadow: isActive
            ? "0 0 0 1px rgba(124, 108, 246, 0.85), 0 0 16px rgba(124, 108, 246, 0.25)"
            : undefined,
        },
      }}
    >
      {isActive && (
        <motion.div
          layoutId={`active-pill-${instanceId}`}
          className="active-pill"
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 9,
            background: "rgba(124, 108, 246, 0.18)",
            boxShadow:
              "0 0 0 1px rgba(124, 108, 246, 0.6), 0 0 12px rgba(124, 108, 246, 0.15)",
            transition: "background 0.15s ease, box-shadow 0.15s ease",
          }}
        />
      )}
      <Box
        sx={{
          position: "relative",
          display: "flex",
          color: isActive ? tokens.accent : "inherit",
          zIndex: 1,
        }}
      >
        {item.icon}
      </Box>
      {!collapsed && (
        <Typography
          sx={{
            position: "relative",
            zIndex: 1,
            fontSize: 13.5,
            fontWeight: isActive ? 700 : 500,
            flex: 1,
            whiteSpace: "nowrap",
          }}
        >
          {item.label}
        </Typography>
      )}
      {!collapsed && item.badge && (
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            fontSize: 10.5,
            fontWeight: 700,
            color: "#0B0E14",
            bgcolor: tokens.accent2,
            borderRadius: "999px",
            minWidth: 18,
            height: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 0.5,
          }}
        >
          {item.badge}
        </Box>
      )}
    </Box>
  );
  return collapsed ? (
    <Tooltip title={item.label} placement="right">
      {row}
    </Tooltip>
  ) : (
    row
  );
};

export default NavItemRow;
