import { SvgTextProps } from "./text-center";

const SvgChevronDown = ({
  className,
  height = "18px",
  style,
  onClick,
}: SvgTextProps) => {
  return (
    <svg
      fill="none"
      width="auto"
      height={height}
      style={style}
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      onClick={onclick}
    >
      <rect width="24" height="24" fill="transparent" />
      <path
        d="M17 9.5L12 14.5L7 9.5"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default SvgChevronDown;
