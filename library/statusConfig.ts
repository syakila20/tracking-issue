import { ReactNode } from "react";

export type BadgeVariant = {
  label: string;
  color: "gray" | "info" | "success" | "warning" | "failure";
  icon?: ReactNode;
  emphasis?: boolean;
};

export enum IssueStatus {
  OPEN = "OPEN",
  IN_PROGRESS = "IN_PROGRESS",
  DONE = "DONE",
  REJECTED = "REJECTED",
}

export enum IssuePriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL",
}

export const ISSUE_STATUS_VARIANTS = {
  OPEN: {
    label: "Open",
    color: "gray",
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "info",
  },
  DONE: {
    label: "Done",
    color: "success",
  },
  REJECTED: {
    label: "Rejected",
    color: "failure",
  },
} satisfies Record<IssueStatus, BadgeVariant>;

export const ISSUE_PRIORITY_VARIANTS = {
  LOW: {
    label: "Low",
    color: "gray",
  },
  MEDIUM: {
    label: "Medium",
    color: "warning",
  },
  HIGH: {
    label: "High",
    color: "failure",
  },
  CRITICAL: {
    label: "Critical",
    color: "failure",
    emphasis: true,
  },
} satisfies Record<IssuePriority, BadgeVariant>;

const TypeMapping = {
  status: ISSUE_STATUS_VARIANTS,
  priority: ISSUE_PRIORITY_VARIANTS,
};

export const MappingLoVBy = (type: "status" | "priority") =>
  Object.entries(TypeMapping[type]).map(([value, config]) => ({
    value,
    label: config.label,
  }));
