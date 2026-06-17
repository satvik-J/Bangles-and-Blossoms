import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Neutral cream placeholder shown when a product has no valid image. */
export const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="#F2E8D8"/>
      <text x="50%" y="50%" font-family="Georgia, serif" font-size="34" fill="#C4A054"
        text-anchor="middle" dominant-baseline="middle">Bangles &amp; Blossoms</text>
    </svg>`
  )

/**
 * next/image only accepts absolute http(s) URLs, root-relative paths (/foo.jpg),
 * or data: URIs. Anything else (e.g. a Windows file path pasted by mistake)
 * crashes the render, so fall back to a safe placeholder.
 */
export function safeImageSrc(src?: string | null): string {
  if (!src) return PLACEHOLDER_IMAGE
  const s = src.trim()
  if (/^https?:\/\//i.test(s) || s.startsWith('/') || s.startsWith('data:')) return s
  return PLACEHOLDER_IMAGE
}
