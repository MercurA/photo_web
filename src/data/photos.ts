import { PLACEHOLDER_ALT_PREFIX } from '../constants/copy'
import { HERO_SEED, FULL_SIZE, HERO_SIZE, PHOTO_COUNT, PHOTO_SIZE, PLACEHOLDER_SEED_PREFIX, placeholderUrl } from '../constants/images'

export interface Photo {
  id: number
  src: string
  full: string
  alt: string
}

// Placeholders — swap for real photos later.
export const photos: Photo[] = Array.from({ length: PHOTO_COUNT }, (_, i) => ({
  id: i + 1,
  src: placeholderUrl(`${PLACEHOLDER_SEED_PREFIX}-${i + 1}`, PHOTO_SIZE),
  full: placeholderUrl(`${PLACEHOLDER_SEED_PREFIX}-${i + 1}`, FULL_SIZE),
  alt: `${PLACEHOLDER_ALT_PREFIX} ${i + 1}`,
}))

export const heroPhoto = placeholderUrl(HERO_SEED, HERO_SIZE)
