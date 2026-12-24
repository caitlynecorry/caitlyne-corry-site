/**
 * The personal signature: a profile drawn as one continuous line on a
 * 32-unit grid. Neck, crown arc, brow, nose, lip and chin, built only from
 * straight segments and a single arc. Kept in sync with public/icon.svg.
 */
export const FACE_PATH = "M9 30V18A10 10 0 0 1 21 6.5L22 12L26.5 17.5H22.5V20.5L21 23H18V30";

export function BrandMark({
  className,
  title,
  strokeWidth = 1.5,
}: {
  className?: string;
  title?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        d={FACE_PATH}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeLinejoin="miter"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
