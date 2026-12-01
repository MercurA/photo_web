export const GRID = {
  baseCols: 3,
  wideCols: 7,
  wideBreakpointPx: 1024,
  roomyBreakpointPx: 768, // Tailwind md: (phone layout below)
} as const

export const gridColumns = (cols: number) => `repeat(${cols}, 1fr)`

/** The menu always sits in the middle column. */
export const menuCellIndex = (cols: number) => Math.floor(cols / 2)
