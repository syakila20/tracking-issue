import { SvgTextProps } from "./text-center";

const SvgDashboard = ({ className, height = "18px", style }: SvgTextProps) => {
  return (
    <svg
      fill="currentColor"
      width="auto"
      height={height}
      style={style}
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      id="dashboard"
    >
      <rect x="2" y="2" width="9" height="11" rx="2"></rect>
      <rect x="13" y="2" width="9" height="7" rx="2"></rect>
      <rect x="2" y="15" width="9" height="7" rx="2"></rect>
      <rect x="13" y="11" width="9" height="11" rx="2"></rect>
    </svg>
  );
};

export default SvgDashboard;
