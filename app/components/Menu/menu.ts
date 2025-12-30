import SvgDashboard from "@/app/icon/dashboard";
import SvgTaskList from "@/app/icon/task-list";

// config/sidebar-menu.ts
export type IUserRole = "ADMIN" | "STAFF" | "USER";
export interface SidebarMenu {
  label: string;
  path?: string;
  icon: React.ReactNode;
  roles: IUserRole[];
  children?: {
    label: string;
    path: string;
    roles: IUserRole[];
  }[];
}

export const SIDEBAR_MENU: SidebarMenu[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: "dashboard",
    roles: ["ADMIN", "STAFF", "USER"],
  },
  {
    label: "Project",
    icon: "task",
    roles: ["ADMIN"],
    children: [
      {
        label: "List",
        path: "/project",
        roles: ["ADMIN"],
      },
    ],
  },
];

// utils/isActive.ts
export function isActivePath(currentPath: string, targetPath?: string) {
  if (!targetPath) return false;
  return currentPath === targetPath || currentPath.startsWith(targetPath + "/");
}
