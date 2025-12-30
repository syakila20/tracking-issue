import { SvgTextProps } from "./text-center";

const SvgXMark = ({ className, height = "18px", style }: SvgTextProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      stroke-width="1.5"
      fill="currentColor"
      width="auto"
      height={height}
      style={style}
      className={className}
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M6 18 18 6M6 6l12 12"
      />
    </svg>
  );
};

export default SvgXMark;
