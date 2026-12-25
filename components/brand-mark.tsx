/**
 * The personal signature: a front-facing portrait in fine line, framed by a
 * circle. Symmetrical hair parts at the crown and flows down both sides;
 * the eyes are gently closed. Kept in sync with public/icon.svg.
 */
export const MARK_PATHS = [
  // Hair: centre part, outer and inner strands, mirrored left and right
  "M32 10C18 9 11 24 13 40C14 48 19 54 26 57.5",
  "M32 10C46 9 53 24 51 40C50 48 45 54 38 57.5",
  "M32 10C22 11 16.5 24 18 38C19 46 23 52 29.5 55.5",
  "M32 10C42 11 47.5 24 46 38C45 46 41 52 34.5 55.5",
  "M32 10C26 11 22 18 22.5 28",
  "M32 10C38 11 42 18 41.5 28",
  // Face
  "M22.5 28C22.5 38 26 45.5 32 46.5C38 45.5 41.5 38 41.5 28",
  // Closed eyes
  "M26.5 30.5C28 32.2 29.5 32.2 31 30.5",
  "M33 30.5C34.5 32.2 36 32.2 37.5 30.5",
  // Nose
  "M32 32.5C32.2 34.5 32.6 36 33.2 36.8C32.5 37.3 31.5 37.3 30.8 36.9",
  // Lips
  "M29.8 41.2C31 40.5 31.7 40.6 32 41C32.3 40.6 33 40.5 34.2 41.2C33 42.6 31 42.6 29.8 41.2Z",
  // Neck
  "M28.5 46.2V51",
  "M35.5 46.2V51",
];

export function BrandMark({
  className,
  title,
  strokeWidth = 1.1,
}: {
  className?: string;
  title?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      >
        <circle cx="32" cy="32" r="30" vectorEffect="non-scaling-stroke" />
        {MARK_PATHS.map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
