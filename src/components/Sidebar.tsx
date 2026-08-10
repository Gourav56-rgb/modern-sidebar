"use client";

import Stack from "@mui/material/Stack";
import SidebarHeader from "./sidebar/SidebarHeader";
import SidebarFooter from "./sidebar/SidebarFooter";
import SidebarSearch from "./sidebar/SidebarSearch";
import SidebarNav from "./sidebar/SidebarNav";
import { EXPANDED_WIDTH, COLLAPSED_WIDTH } from "./sidebar/data";
import { tokens } from "@/app/theme";

export function SidebarContent ({
  collapsed,
  onToggleCollapse,
  active,
  onSelect,
  showCollapseControl,
  instanceId = "default",
}: {
  collapsed: boolean;
  onToggleCollapse?: () => void;
  active: string;
  onSelect: (key: string) => void;
  showCollapseControl?: boolean;
  instanceId?: string;
}) {
  return (
    <Stack
      sx={{ height: "100%", color: tokens.textPrimary, overflow: "hidden" }}
    >
      <SidebarHeader
        collapsed={collapsed}
        onToggleCollapse={onToggleCollapse}
        showCollapseControl={showCollapseControl!}
      />
      <SidebarSearch collapsed={collapsed} />
      <SidebarNav
        collapsed={collapsed}
        active={active}
        onSelect={onSelect}
        instanceId={instanceId}
      />
      <SidebarFooter collapsed={collapsed} />
    </Stack>
  );
};

export { EXPANDED_WIDTH, COLLAPSED_WIDTH };
