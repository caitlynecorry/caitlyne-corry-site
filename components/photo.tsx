import Image from "next/image";

export type PhotoAsset = {
  src: string | null;
  alt: string;
  /** CSS object-position, e.g. "50% 30%", for intentional cropping */
  focus?: string;
};

/**
 * Every photograph on the site goes through here so it inherits the
 * translucent monochrome treatment (see `.photo` in globals.css).
 * Pass `src: null` to reserve the space with a labelled placeholder.
 */
export function Photo({
  asset,
  className = "",
  surface = "pink",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
}: {
  asset: PhotoAsset;
  className?: string;
  surface?: "pink" | "paper";
  sizes?: string;
  priority?: boolean;
}) {
  if (!asset.src) {
    return (
      <div className={`hatch relative flex items-end p-4 ${className}`} role="img" aria-label={asset.alt}>
        <span className="annotation">Photograph to come</span>
      </div>
    );
  }

  return (
    <figure className={`photo ${surface === "paper" ? "photo-paper" : ""} ${className}`}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: asset.focus ?? "50% 50%" }}
      />
    </figure>
  );
}
