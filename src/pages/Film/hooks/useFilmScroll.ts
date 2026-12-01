import { useLayoutEffect, useRef, type RefObject } from 'react'
import { DOM_EVENTS } from '../../../constants/dom'
import { FILM, NEGATIVE_VAR } from '../../../constants/film'
import { GRID } from '../../../constants/grid'

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const slide = (el: HTMLElement, x: number) => { el.style.transform = `translateX(${x}px)` }
const isMobile = () => window.innerWidth < GRID.roomyBreakpointPx

// 0 = full colour (frame centred), 1 = full negative.
export const negativeAmount = (distance: number) =>
  clamp01((Math.abs(distance) - FILM.colorStartDist) / FILM.colorSpanDist)

// Desktop: page scroll through `section` slides `strip` sideways.
// Mobile: no page scroll; the returned `step(±1)` (from a swipe) glides to the next frame and locks on it.
// Each frame goes colour <-> negative by its distance from the centre.
export function useFilmScroll(section: RefObject<HTMLElement | null>, strip: RefObject<HTMLElement | null>) {
  const stepRef = useRef((dir: number) => { void dir })
  useLayoutEffect(() => {
    const sec = section.current
    const el = strip.current
    if (!sec || !el) return
    let raf = 0
    let pos = 0 // mobile: current (animated) frame position
    let target = 0
    const apply = (f: number) => {
      const frames = Array.from(el.children) as HTMLElement[]
      const pitch = frames.length > 1 ? frames[1].offsetLeft - frames[0].offsetLeft : 1
      slide(el, -(f * pitch + (frames[0]?.offsetWidth ?? 0) / 2))
      frames.forEach((fr, i) => fr.style.setProperty(NEGATIVE_VAR, String(negativeAmount(i - f))))
    }
    const fromScroll = () => {
      raf = 0
      const range = Math.max(sec.offsetHeight - window.innerHeight, 1)
      apply(clamp01((window.scrollY - sec.offsetTop) / range) * (FILM.frameCount - 1))
    }
    const glide = () => {
      pos += (target - pos) * FILM.glideEase
      if (Math.abs(target - pos) < 0.002) pos = target
      apply(pos)
      raf = pos === target ? 0 : requestAnimationFrame(glide)
    }
    const refresh = () => {
      if (raf) return
      if (isMobile()) apply(pos = target)
      else raf = requestAnimationFrame(fromScroll)
    }
    stepRef.current = (dir) => {
      if (!isMobile()) return
      target = Math.min(FILM.frameCount - 1, Math.max(0, Math.round(target) + dir))
      if (!raf) raf = requestAnimationFrame(glide)
    }
    refresh()
    window.addEventListener(DOM_EVENTS.scroll, refresh, { passive: true })
    window.addEventListener(DOM_EVENTS.resize, refresh)
    return () => {
      window.removeEventListener(DOM_EVENTS.scroll, refresh)
      window.removeEventListener(DOM_EVENTS.resize, refresh)
      cancelAnimationFrame(raf)
    }
  }, [section, strip])
  return (dir: number) => stepRef.current(dir)
}
