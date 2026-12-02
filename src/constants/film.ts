import { PLACEHOLDER_SEED_PREFIX, placeholderUrl } from './images'

export const FILM = {
  frameCount: 10,
  scrollPerFrameSvh: 60, // page scroll needed to advance one frame
  perfsPerFrame: 4, // 35mm: four sprocket holes per frame
  colorStartDist: 0.2, // frames this close to centre (in frame units) are fully colour
  colorSpanDist: 0.5, // distance over which colour fades back to negative
  glideEase: 0.16, // mobile: fraction of the remaining distance covered each frame
  smoothMs: 150, // desktop: easing time constant while the page chases the wheel (bigger = floatier)
  swipeMinPx: 50, // horizontal travel that counts as a swipe
  snapIdleMs: 160, // desktop: input pause before the goal moves onto a frame
  flashMs: 320, // camera-flash fade
  detailMs: 750, // image travel between the strip and the left side
  detailReturnFadeMs: 350, // strip fades back in while the extracted image fades out
  snapNudge: 0.12, // fraction of a frame of scroll that counts as 'go to the next frame'
} as const

export interface FilmFrame {
  src: string
  title: string
  iso: number
  fStop: number
  film: string // type of film or camera
  lens: string
}

// Placeholder picture shapes (landscape, portrait, square, panorama, 4:5) to exercise the fixed 3:2 frame.
const PLACEHOLDER_SIZES = ['900/600', '600/900', '800/800', '1400/500', '640/800']

// Placeholder metadata — swap for each real photo's details.
const PLACEHOLDER_TITLES = ['Library', 'Star trails', 'Pines', 'Harbour', 'Dunes', 'Rooftops', 'Fog', 'Market', 'Bridge', 'Dusk']
const PLACEHOLDER_FILMS = ['Kodak Portra 400', 'Ilford HP5', 'Fuji Superia 400', 'Leica M6']
const PLACEHOLDER_LENSES = ['35mm', '50mm', '85mm']

export const filmFrames: FilmFrame[] = Array.from({ length: FILM.frameCount }, (_, i) => ({
  src: placeholderUrl(`${PLACEHOLDER_SEED_PREFIX}-film-${i + 1}`, PLACEHOLDER_SIZES[i % PLACEHOLDER_SIZES.length]),
  title: PLACEHOLDER_TITLES[i % PLACEHOLDER_TITLES.length],
  iso: [100, 200, 400, 800][i % 4],
  fStop: [1.8, 2.8, 4, 5.6, 8][i % 5],
  film: PLACEHOLDER_FILMS[i % PLACEHOLDER_FILMS.length],
  lens: PLACEHOLDER_LENSES[i % PLACEHOLDER_LENSES.length],
}))
