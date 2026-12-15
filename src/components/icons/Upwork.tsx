import type { SVGProps } from "react";

interface UpworkProps extends Omit<SVGProps<SVGSVGElement>, "width" | "height"> {
  size?: number | string;
}

/**
 * Upwork "Up" mark redrawn as a line icon so it matches lucide-react
 * (24x24 box, 2px round strokes, currentColor).
 */
const Upwork = ({ size = 24, strokeWidth = 2, ...props }: UpworkProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}>
    <path d="M1.4 4.3V10.6a3.9 3.9 0 0 0 7.8 0V4.3" />
    <path d="M9.6 7.4l3.2 5.2" />
    <path d="M12.7 19.9l1.5-7.4" />
    <path d="M14.5 10.5a4.07 4.07 0 1 1 8.14 0a4.07 4.07 0 1 1-8.14 0" />
  </svg>
);

export default Upwork;
