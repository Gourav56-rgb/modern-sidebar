import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import { motion, AnimatePresence } from "framer-motion";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import { BrandMark } from "./BrandMark";
import { tokens } from "@/app/theme";

const SidebarHeader = ({
  collapsed,
  onToggleCollapse,
  showCollapseControl,
}: {
  collapsed: boolean;
  onToggleCollapse?: () => void;
  showCollapseControl: boolean;
}) => {
  return (
    <Stack
      direction="row"
      sx={{
        alignItems: "center",
        justifyContent: "space-between",
        px: collapsed ? 1.5 : 2.5,
        pt: 2.5,
        pb: 2,
      }}
    >
      <Stack
        direction="row"
        spacing={1.25}
        sx={{ alignItems: "center", minWidth: 0 }}
      >
        <BrandMark />
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              key="brand-text"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.18 }}
              style={{ overflow: "hidden", whiteSpace: "nowrap" }}
            >
              <Typography variant="h6" sx={{ fontSize: 15.5, lineHeight: 1.2 }}>
                Gourav
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: tokens.textMuted, fontSize: 11.5 }}
              >
                Pro sidebar
              </Typography>
            </motion.div>
          )}
        </AnimatePresence>
      </Stack>

      {showCollapseControl && !collapsed && (
        <IconButton
          size="small"
          onClick={onToggleCollapse}
          sx={{
            color: tokens.textMuted,
            border: `1px solid ${tokens.border}`,
            borderRadius: "8px",
            width: 28,
            height: 28,
            "&:hover": {
              color: tokens.textPrimary,
              borderColor: tokens.accent,
            },
          }}
        >
          <ChevronLeftRoundedIcon sx={{ fontSize: 18 }} />
        </IconButton>
      )}
    </Stack>
  );
};

export default SidebarHeader;
