import { useEffect } from 'react'
import { KEYDOWN_EVENT, KEYS } from '../../../constants/dom'

/** Keyboard nav while the lightbox is open; also freezes page scroll. */
export function useLightboxKeys(prev: () => void, next: () => void, close: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === KEYS.left) prev()
      else if (e.key === KEYS.right) next()
      else if (e.key === KEYS.escape) close()
    }
    window.addEventListener(KEYDOWN_EVENT, onKey)
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener(KEYDOWN_EVENT, onKey)
      document.body.style.overflow = overflow
    }
  }, [prev, next, close])
}
