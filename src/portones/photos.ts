/**
 * The "Fotos" folder. Empty = access denied; add entries (files in
 * `public/portones/`) and it becomes a real gallery, no other change needed.
 */
export interface Photo {
  /** File name as shown under the thumbnail. */
  name: string
  src: string
  /** What the photo shows, for people who can't see it. */
  alt: string
}

export const PHOTOS: Photo[] = []
