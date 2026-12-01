import { useSyncExternalStore } from 'react'
import { DOM_EVENTS } from '../../constants/dom'
import { GRID } from '../../constants/grid'

const subscribe = (notify: () => void) => {
  window.addEventListener(DOM_EVENTS.resize, notify)
  return () => window.removeEventListener(DOM_EVENTS.resize, notify)
}
const useWidth = () => useSyncExternalStore(subscribe, () => window.innerWidth)

export function useGridColumns() {
  return useWidth() >= GRID.wideBreakpointPx ? GRID.wideCols : GRID.baseCols
}
