/* Cache-busting helper: bumping ASSET_VERSION changes every image URL, so
   browsers fetch the new files instead of reusing cached copies. */
export const ASSET_VERSION = '2026-12-13c'

export function asset(path) {
  if (!path) return path
  if (/^(https?:|data:)/.test(path)) return path
  return `${path}?v=${ASSET_VERSION}`
}
