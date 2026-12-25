import type { PhotoAsset } from "@/components/photo";

/**
 * One place to swap photographs. Drop a new file into /public/media and
 * point the entry at it; the monochrome treatment is applied automatically.
 */
export const PHOTOS = {
  home: {
    src: "/media/caitlyne-meet.jpg",
    alt: "Caitlyne Corry lying across a wooden bench beneath a window, smiling toward the camera",
    focus: "30% 70%",
  },
} satisfies Record<string, PhotoAsset>;
