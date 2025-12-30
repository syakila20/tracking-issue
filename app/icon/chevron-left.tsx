import { SvgTextProps } from "./text-center";

const SvgChevronLeft = ({
  className,
  height = "18px",
  style,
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
    >
      <rect width="24" height="24" fill="transparent" />
      <path
        d="M14.5 17L9.5 12L14.5 7"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default SvgChevronLeft;
