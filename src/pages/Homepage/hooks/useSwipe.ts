import { useRef, type TouchEvent } from 'react'
import { SWIPE_MIN_PX } from '../../../constants/dom'

/** Horizontal swipe: left swipe = next, right swipe = prev. */
export function useSwipe(prev: () => void, next: () => void) {
  const startX = useRef(0)
  return {
    onTouchStart: (e: TouchEvent) => { startX.current = e.touches[0].clientX },
    onTouchEnd: (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX.current
      if (dx < -SWIPE_MIN_PX) next()
      else if (dx > SWIPE_MIN_PX) prev()
    },
  }
}
