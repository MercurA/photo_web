export const GRID = {
  baseCols: 3,
  wideCols: 7,
  wideBreakpointPx: 1024,
  roomyBreakpointPx: 768, // matches Tailwind md: cell padding steps up here
  padBasePx: 16, // p-4
  padRoomyPx: 24, // p-6
  imageRatio: 4 / 3,
  headerTopRowPx: 32, // h-8
  headerMenuRowPx: 48, // h-12
} as const

export const HEADER_HEIGHT_PX = GRID.headerTopRowPx + GRID.headerMenuRowPx

export const gridColumns = (cols: number) => `repeat(${cols}, 1fr)`

/** The menu always sits in the middle column. */
export const menuCellIndex = (cols: number) => Math.floor(cols / 2)

// Outer ends: no overshoot (verticals) / inset from the screen edge (horizontals) (CSS vars read in index.css).
export const EDGE_CLASSES = {
  // Horizontals stop short of the screen edge but stick out ~10px past the photos' outer edge.
  left: '[--over-l:-6px] md:[--over-l:-14px]',
  right: '[--over-r:-6px] md:[--over-r:-14px]',
  top: '[--over-top:0px]',
  bottom: '[--over-b:0px]',
} as const
