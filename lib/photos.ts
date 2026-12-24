import type { PhotoAsset } from "@/components/photo";

/**
 * One place to swap photographs. Drop a new file into /public/media and
 * point the entry at it; the monochrome treatment is applied automatically.
 * Set `src` to null to show a placeholder instead.
 */
export const PHOTOS = {
  home: {
    src: "/media/caitlyne-studio-portrait.jpg",
    alt: "Black-and-white portrait of Caitlyne Corry, looking off to the side in soft window light",
    focus: "45% 35%",
  },
  bench: {
    src: "/media/caitlyne-meet.jpg",
    alt: "Caitlyne Corry lying across a wooden bench beneath a window, smiling toward the camera",
    focus: "20% 70%",
  },
  about: {
    src: "/media/caitlyne-about.jpg",
    alt: "Caitlyne Corry in a handstand in an empty studio",
    focus: "50% 40%",
  },
  work: {
    src: "/media/caitlyne-portrait.jpg",
    alt: "Caitlyne Corry stretched forward on a mat, arms reaching toward the camera",
    focus: "50% 60%",
  },
  contact: {
    src: null,
    alt: "Portrait of Caitlyne Corry",
  },
} satisfies Record<string, PhotoAsset>;
