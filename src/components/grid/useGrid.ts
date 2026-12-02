import { useSyncExternalStore } from 'react'
import { GRID } from '../../constants/grid'

const subscribe = (notify: () => void) => {
  window.addEventListener('resize', notify)
  return () => window.removeEventListener('resize', notify)
}
const useWidth = () => useSyncExternalStore(subscribe, () => window.innerWidth)

export function useGridColumns() {
  return useWidth() >= GRID.wideBreakpointPx ? GRID.wideCols : GRID.baseCols
}
