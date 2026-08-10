import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { NAV_GROUPS } from "./data";
import NavItemRow from "./NavItemRow";
import { tokens } from "@/app/theme";

const SidebarNav = ({
  collapsed,
  active,
  onSelect,
  instanceId,
}: {
  collapsed: boolean;
  active: string;
  onSelect: (key: string) => void;
  instanceId: string;
}) => {
  return (
    <Box
      sx={{
        flex: 1,
        overflowY: "auto",
        overflowX: "hidden",
        px: collapsed ? 1.25 : 1.75,
      }}
    >
      {NAV_GROUPS.map((group) => (
        <Box key={group.label} sx={{ mb: 2 }}>
          {!collapsed && (
            <Typography
              sx={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: tokens.textMuted,
                textTransform: "uppercase",
                px: 1.25,
                mb: 0.75,
              }}
            >
              {group.label}
            </Typography>
          )}
          <Stack spacing={0.25}>
            {group.items.map((item) => (
              <NavItemRow
                key={item.key}
                item={item}
                isActive={active === item.key}
                collapsed={collapsed}
                onSelect={onSelect}
                instanceId={instanceId}
              />
            ))}
          </Stack>
        </Box>
      ))}
    </Box>
  );
};

export default SidebarNav;
