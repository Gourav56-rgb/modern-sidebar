import * as React from "react";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";
import GroupRoundedIcon from "@mui/icons-material/GroupRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";

export type NavItem = {
  key: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      {
        key: "overview",
        label: "Overview",
        icon: <DashboardRoundedIcon fontSize="small" />,
      },
      {
        key: "analytics",
        label: "Analytics",
        icon: <InsightsRoundedIcon fontSize="small" />,
      },
      {
        key: "projects",
        label: "Projects",
        icon: <FolderRoundedIcon fontSize="small" />,
      },
    ],
  },
  {
    label: "Communication",
    items: [
      {
        key: "messages",
        label: "Messages",
        icon: <ForumRoundedIcon fontSize="small" />,
        badge: 3,
      },
      {
        key: "team",
        label: "Team",
        icon: <GroupRoundedIcon fontSize="small" />,
      },
    ],
  },
  {
    label: "Manage",
    items: [
      {
        key: "settings",
        label: "Settings",
        icon: <SettingsRoundedIcon fontSize="small" />,
        badge: 3,
      },
    ],
  },
];

export const EXPANDED_WIDTH = 264;
export const COLLAPSED_WIDTH = 84;
