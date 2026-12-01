import { useSyncExternalStore } from 'react'
import { DOM_EVENTS } from '../../constants/dom'
import { GRID, HEADER_HEIGHT_PX } from '../../constants/grid'

const subscribe = (notify: () => void) => {
  window.addEventListener(DOM_EVENTS.resize, notify)
  return () => window.removeEventListener(DOM_EVENTS.resize, notify)
}
const useWidth = () => useSyncExternalStore(subscribe, () => window.innerWidth)
const useHeight = () => useSyncExternalStore(subscribe, () => window.innerHeight)

export function useGridColumns() {
  return useWidth() >= GRID.wideBreakpointPx ? GRID.wideCols : GRID.baseCols
}

/** Cell count that always makes whole rows and at least fills the screen; photos repeat to fill. */
export function useFilledCells(photoCount: number) {
  const cols = useGridColumns()
  const width = useWidth()
  const height = useHeight()
  const pad = width >= GRID.roomyBreakpointPx ? GRID.padRoomyPx : GRID.padBasePx
  const cellW = width / cols
  const cellH = GRID.imageRatio * (cellW - 2 * pad) + 2 * pad
  const rowsToFill = Math.ceil((height - HEADER_HEIGHT_PX) / cellH)
  if (photoCount === 0) return 0 // nothing to repeat
  return Math.max(rowsToFill, Math.ceil(photoCount / cols)) * cols
}
