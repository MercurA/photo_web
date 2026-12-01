const PLACEHOLDER_HOST = 'https://picsum.photos/seed'
export const PLACEHOLDER_SEED_PREFIX = 'hermes'


export const placeholderUrl = (seed: string, size: string) => `${PLACEHOLDER_HOST}/${seed}/${size}`
