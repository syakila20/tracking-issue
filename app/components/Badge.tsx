import { BadgeVariant } from "@/library/statusConfig";
import { Badge as FlowbiteBadge } from "flowbite-react";

type Props = {
  variant: BadgeVariant;
};

const Badge = ({ variant }: Props) => {
  return (
    <div className="flex flex-wrap gap-2 w-full">
      <FlowbiteBadge
        color={variant.color}
        className={variant.emphasis ? "animate-pulse" : ""}
      >
        {variant.icon && <span className="mr-1">{variant.icon}</span>}
        {variant.label}
      </FlowbiteBadge>
    </div>
  );
};

export default Badge;
