import { useRef, type TouchEvent } from 'react'
import { FILM } from '../../../constants/film'

/** Horizontal swipe: left swipe = next, right swipe = prev. */
export function useSwipe(prev: () => void, next: () => void) {
  const startX = useRef(0)
  return {
    onTouchStart: (e: TouchEvent) => { startX.current = e.touches[0].clientX },
    onTouchEnd: (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX.current
      if (dx < -FILM.swipeMinPx) next()
      else if (dx > FILM.swipeMinPx) prev()
    },
  }
}
