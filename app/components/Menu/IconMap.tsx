import SvgDashboard from "@/app/icon/dashboard";
import SvgTaskList from "@/app/icon/task-list";

export type IconKey =
  | "dashboard"
  | "management"
  | "users"
  | "settings"
  | "task";

export const ICON_MAP: Record<IconKey, unknown> = {
  dashboard: <SvgDashboard />,
  task: <SvgTaskList />,
  management: undefined,
  users: undefined,
  settings: undefined,
};
