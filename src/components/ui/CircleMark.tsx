/** Circle-with-triangle mark used as bullets and pager icons on job pages. */
export function CircleMark({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 100 100"
      style={{ width: size, height: size }}
    >
      <path
        d="M50 8a42 42 0 1 1 0 84a42 42 0 1 1 0-84ZM50 26L74 70H26Z"
        pathLength={1}
        fill="none"
        fillRule="evenodd"
        stroke="currentColor"
        strokeWidth={4}
      />
    </svg>
  );
}
