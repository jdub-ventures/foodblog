import {createImageUrlBuilder} from '@sanity/image-url'
import type {Photo} from './types'
import {sanityConfig} from './sanity'

const builder = sanityConfig ? createImageUrlBuilder(sanityConfig) : null

export const DEFAULT_WIDTHS = [400, 800, 1200, 1600]

/** URL for a photo at a given width. Sanity serves resized WebP/AVIF automatically. */
export function photoUrl(photo: Photo, width: number, aspect?: number): string {
  if (photo.src) return photo.src
  if (!builder || !photo.asset) return '/images/placeholder.svg'
  let b = builder.image(photo as any).width(width).auto('format').fit('crop')
  if (aspect) b = b.height(Math.round(width / aspect))
  return b.url()
}

export function photoSrcset(photo: Photo, aspect?: number, widths = DEFAULT_WIDTHS): string | undefined {
  if (photo.src || !builder || !photo.asset) return undefined
  return widths.map((w) => `${photoUrl(photo, w, aspect)} ${w}w`).join(', ')
}
