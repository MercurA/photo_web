import { useEffect, type RefObject } from 'react'
import Lenis from 'lenis'
import { DOM_EVENTS, REDUCED_MOTION_QUERY, SNAP_DURATION_S, SNAP_FALLBACK_MS } from '../../../constants/dom'

/**
 * Scrolling down/swiping up from the hero glides to the gallery;
 * scrolling up at the top of the gallery glides back to the hero.
 */
export function useSnapScroll(hero: RefObject<HTMLElement | null>, gallery: RefObject<HTMLElement | null>) {
  useEffect(() => {
    // Respect reduced motion: leave native scrolling untouched.
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return

    const lenis = new Lenis({ autoRaf: true })
    let busy = false
    let touchY = 0
    let fallback: ReturnType<typeof setTimeout> | undefined

    const go = (el: HTMLElement | null) => {
      if (!el || busy) return
      busy = true
      const release = () => { busy = false; clearTimeout(fallback) }
      // Safety net: never leave scrolling locked if onComplete doesn't fire.
      fallback = setTimeout(release, SNAP_FALLBACK_MS)
      lenis.scrollTo(el, { duration: SNAP_DURATION_S, onComplete: release })
    }
    const atHero = () => window.scrollY < window.innerHeight * 0.5
    const atGalleryTop = () => {
      const g = gallery.current
      return !!g && Math.abs(g.getBoundingClientRect().top) < 8
    }

    const onWheel = (e: WheelEvent) => {
      if (busy) return e.preventDefault()
      if (e.deltaY > 0 && atHero()) { e.preventDefault(); go(gallery.current) }
      else if (e.deltaY < 0 && atGalleryTop()) { e.preventDefault(); go(hero.current) }
    }
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0].clientY }
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchY - e.touches[0].clientY // >0 = swipe up
      if (busy) return e.cancelable && e.preventDefault()
      if (dy > 20 && atHero()) { e.cancelable && e.preventDefault(); go(gallery.current) }
      else if (dy < -20 && atGalleryTop()) { e.cancelable && e.preventDefault(); go(hero.current) }
    }

    window.addEventListener(DOM_EVENTS.wheel, onWheel, { passive: false })
    window.addEventListener(DOM_EVENTS.touchStart, onTouchStart, { passive: true })
    window.addEventListener(DOM_EVENTS.touchMove, onTouchMove, { passive: false })
    return () => {
      window.removeEventListener(DOM_EVENTS.wheel, onWheel)
      window.removeEventListener(DOM_EVENTS.touchStart, onTouchStart)
      window.removeEventListener(DOM_EVENTS.touchMove, onTouchMove)
      clearTimeout(fallback)
      lenis.destroy()
    }
  }, [hero, gallery])
}
