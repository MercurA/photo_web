const PLACEHOLDER_HOST = 'https://picsum.photos/seed'
export const PLACEHOLDER_SEED_PREFIX = 'hermes'
export const HERO_SEED = `${PLACEHOLDER_SEED_PREFIX}-hero`

export const HERO_SIZE = '1920/1280'
export const PHOTO_SIZE = '600/800'
export const FULL_SIZE = '1200/1600'
export const PHOTO_COUNT = 2

export const placeholderUrl = (seed: string, size: string) => `${PLACEHOLDER_HOST}/${seed}/${size}`

export const IMAGE_STATUS = { loading: 'loading', loaded: 'loaded', error: 'error' } as const
export type ImageStatus = (typeof IMAGE_STATUS)[keyof typeof IMAGE_STATUS]
