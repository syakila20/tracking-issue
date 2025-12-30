export interface SvgTextProps {
  className?: string;
  height?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}
const SvgTextCenter = ({ className, height = "18px", style }: SvgTextProps) => {
  return (
    <svg
      width="auto"
      height={height}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      style={style}
      className={className}
    >
      <g stroke="currentColor" stroke-linecap="round" stroke-width="2">
        <path d="M4 6h16" />
        <path d="M7 10h10" />
        <path d="M4 14h16" />
        <path d="M9 18h6" />
      </g>
    </svg>
  );
};

export default SvgTextCenter;
