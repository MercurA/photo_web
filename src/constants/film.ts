import { PLACEHOLDER_SEED_PREFIX, placeholderUrl } from './images'

export const FILM = {
  frameCount: 10,
  scrollPerFrameSvh: 60, // page scroll needed to advance one frame
  perfsPerFrame: 4, // 35mm: four sprocket holes per frame
  colorStartDist: 0.2, // frames this close to centre (in frame units) are fully colour
  colorSpanDist: 0.5, // distance over which colour fades back to negative
  glideEase: 0.16, // mobile: fraction of the remaining distance covered each frame
  imageSize: '900/600',
} as const

export interface FilmFrame {
  src: string
  title: string
  iso: number
  fStop: number
  film: string // type of film or camera
  lens: string
}

// Placeholder metadata — swap for each real photo's details.
const PLACEHOLDER_TITLES = ['Library', 'Star trails', 'Pines', 'Harbour', 'Dunes', 'Rooftops', 'Fog', 'Market', 'Bridge', 'Dusk']
const PLACEHOLDER_FILMS = ['Kodak Portra 400', 'Ilford HP5', 'Fuji Superia 400', 'Leica M6']
const PLACEHOLDER_LENSES = ['35mm', '50mm', '85mm']

export const filmFrames: FilmFrame[] = Array.from({ length: FILM.frameCount }, (_, i) => ({
  src: placeholderUrl(`${PLACEHOLDER_SEED_PREFIX}-film-${i + 1}`, FILM.imageSize),
  title: PLACEHOLDER_TITLES[i % PLACEHOLDER_TITLES.length],
  iso: [100, 200, 400, 800][i % 4],
  fStop: [1.8, 2.8, 4, 5.6, 8][i % 5],
  film: PLACEHOLDER_FILMS[i % PLACEHOLDER_FILMS.length],
  lens: PLACEHOLDER_LENSES[i % PLACEHOLDER_LENSES.length],
}))

export const NEGATIVE_VAR = '--neg'
export const FILM_HEIGHT_VAR = '--film-height'
