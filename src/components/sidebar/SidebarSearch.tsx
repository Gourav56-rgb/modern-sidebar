import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { tokens } from "@/app/theme";

const SidebarSearch = ({ collapsed }: { collapsed: boolean }) => {
  return (
    <Box sx={{ px: collapsed ? 1.5 : 2.5, mb: 1.5 }}>
      {collapsed ? (
        <Tooltip title="Search" placement="right">
          <IconButton
            sx={{
              width: 40,
              height: 40,
              borderRadius: "10px",
              borer: `1px solid ${tokens.border}`,
              color: tokens.textMuted,
            }}
          >
            <SearchRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      ) : (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            border: `1px solid ${tokens.border}`,
            borderRadius: "10px",
            px: 1.25,
            py: 0.75,
            bgcolor: tokens.surfaceAlt,
            transition: "border-color 0.15s ease",
            "&:focus-within": { borderColor: tokens.accent },
          }}
        >
          <SearchRoundedIcon sx={{ fontSize: 18, color: tokens.textMuted }} />
          <InputBase
            placeholder="Search..."
            sx={{
              fontSize: 13.5,
              color: tokens.textPrimary,
              flex: 1,
              "& input::placeholder": { color: tokens.textMuted, opacity: 1 },
            }}
          />
          <Box
            sx={{
              fontSize: 11,
              color: tokens.textMuted,
              border: `1px solid ${tokens.border}`,
              borderRadius: "5px",
              px: 0.6,
              py: 0.1,
            }}
          >
            ⌘K
          </Box>
        </Stack>
      )}
    </Box>
  );
};

export default SidebarSearch;
