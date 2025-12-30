import {
  BadgeVariant,
  ISSUE_PRIORITY_VARIANTS,
  ISSUE_STATUS_VARIANTS,
  IssuePriority,
  IssueStatus,
} from "./statusConfig";

type BadgeDomain = "status" | "priority";

export function createBadgeVariant(
  domain: BadgeDomain,
  value: IssueStatus | IssuePriority
): BadgeVariant {
  switch (domain) {
    case "status":
      return ISSUE_STATUS_VARIANTS[value as IssueStatus];

    case "priority":
      return ISSUE_PRIORITY_VARIANTS[value as IssuePriority];

    default:
      throw new Error("Unsupported badge domain");
  }
}
