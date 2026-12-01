export const DOM_EVENTS = {
  wheel: 'wheel',
  touchStart: 'touchstart',
  touchMove: 'touchmove',
  resize: 'resize',
} as const

export const ROOT_ELEMENT_ID = 'root'

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
export const IMAGE_DECODING = 'async'
export const IMAGE_LOADING = 'lazy'
export const IMAGE_LOADING_EAGER = 'eager'

export const SNAP_DURATION_S = 1.3
export const SNAP_FALLBACK_MS = SNAP_DURATION_S * 1000 + 500

export const KEYDOWN_EVENT = 'keydown'
export const KEYS = { escape: 'Escape', left: 'ArrowLeft', right: 'ArrowRight' } as const
export const SWIPE_MIN_PX = 50
export const DIALOG_ROLE = 'dialog'

// Shrinks the observer root 1px so an element merely touching the viewport edge counts as out of view.
export const EDGE_TOUCH_MARGIN = '-1px 0px 0px 0px'
