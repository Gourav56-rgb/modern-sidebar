import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import CircleRoundedIcon from "@mui/icons-material/CircleRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { tokens } from "@/app/theme";

const SidebarFooter = ({ collapsed }: { collapsed: boolean }) => {
  return (
    <Box
      sx={{
        px: collapsed ? 1.25 : 1.75,
        pb: 2,
        pt: 1.5,
        borderTop: `1px solid ${tokens.border}`,
      }}
    >
      <Stack
        direction="row"
        spacing={1.25}
        sx={{
          alignItems: "center",
          borderRadius: "10px",
          p: 1,
          cursor: "pointer",
          justifyContent: collapsed ? "center" : "flex-start",
          "&:hover": { bgcolor: tokens.surfaceAlt },
        }}
      >
        <Box sx={{ position: "relative", flexShrink: 0 }}>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              fontSize: 13,
              fontWeight: 700,
              bgcolor: tokens.accent,
              color: "#0B0E14",
            }}
          >
            GB
          </Avatar>
          <CircleRoundedIcon
            sx={{
              fontSize: 9,
              color: tokens.accent2,
              position: "absolute",
              bottom: -1,
              right: -1,
              bgcolor: tokens.surface,
              borderRadius: "50%",
            }}
          />
        </Box>
        {!collapsed && (
          <>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography
                sx={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}
                noWrap
              >
                Gourav Behera
              </Typography>
              <Typography
                sx={{ fontSize: 11.5, color: tokens.textMuted }}
                noWrap
              >
                gourav@gourav.io
              </Typography>
            </Box>
            <KeyboardArrowDownRoundedIcon
              sx={{ fontSize: 18, color: tokens.textMuted }}
            />
          </>
        )}
      </Stack>

      {!collapsed && (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            mt: 0.5,
            px: 1,
            py: 0.9,
            borderRadius: "10px",
            cursor: "pointer",
            color: tokens.textMuted,
            "&:hover": { bgcolor: tokens.surfaceAlt, color: "#F26D6D" },
          }}
        >
          <LogoutRoundedIcon sx={{ fontSize: 17 }} />
          <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
            Log out
          </Typography>
        </Stack>
      )}
    </Box>
  );
};

export default SidebarFooter;
