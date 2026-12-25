import { type Track, getReleaseBySlug } from '../lib/releases'

/** The songs behind the desktop, straight from the releases' source of truth. */
export function albumTracks(): Track[] {
  return getReleaseBySlug('glutamato-el-mono-sodico')?.tracks ?? []
}

/** File name of a song's lyrics in "letras (a mano)". */
export function trackFile(index: number): string {
  const n = String(index + 1).padStart(2, '0')
  return `${n} - ${albumTracks()[index]?.title ?? ''}.txt`
}
