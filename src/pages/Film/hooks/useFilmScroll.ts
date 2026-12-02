import { useLayoutEffect, useRef, type RefObject } from 'react'
import { FILM } from '../../../constants/film'
import { GRID } from '../../../constants/grid'

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const slide = (el: HTMLElement, x: number) => { el.style.transform = `translateX(${x}px)` }
const LINE_PX = 16 // wheel deltas reported in lines (Firefox) -> pixels
const isMobile = () => window.innerWidth < GRID.roomyBreakpointPx

// 0 = full colour (frame centred), 1 = full negative.
export const negativeAmount = (distance: number) =>
  clamp01((Math.abs(distance) - FILM.colorStartDist) / FILM.colorSpanDist)

// Desktop: page scroll through `section` slides `strip` sideways; when scrolling pauses it eases onto the nearest frame.
// Mobile: no page scroll; the returned `step(±1)` (from a swipe) glides to the next frame and locks on it.
// Each frame goes colour <-> negative by its distance from the centre.
export function useFilmScroll(section: RefObject<HTMLElement | null>, strip: RefObject<HTMLElement | null>, locked: RefObject<boolean>) {
  const api = useRef({ step: (dir: number) => { void dir }, goTo: (index: number) => { void index; return Promise.resolve() } })
  useLayoutEffect(() => {
    const sec = section.current
    const el = strip.current
    if (!sec || !el) return
    let raf = 0
    let pos = 0 // mobile: current (animated) frame position
    let target = 0
    let idle = 0
    let chase = 0
    let goal = 0
    let cur = 0
    let last = 0
    let anchor = 0 // frame index the page last settled on
    let waiting: (() => void)[] = [] // goTo() callers, released once the motion has settled
    const release = () => { const w = waiting; waiting = []; w.forEach((f) => f()) }
    const apply = (f: number) => {
      const frames = Array.from(el.children) as HTMLElement[]
      const pitch = frames.length > 1 ? frames[1].offsetLeft - frames[0].offsetLeft : 1
      slide(el, -(f * pitch + (frames[0]?.offsetWidth ?? 0) / 2))
      frames.forEach((fr, i) => fr.style.setProperty('--neg', String(negativeAmount(i - f))))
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
      if (!raf) release()
    }
    // Desktop: wheel input only moves a goal; the page chases it with exponential easing (no dead stop),
    // and once input pauses the goal is moved onto a frame so the glide ends exactly there.
    const maxY = () => Math.max(sec.offsetHeight - window.innerHeight, 0)
    const frameSize = () => (FILM.scrollPerFrameSvh / 100) * window.innerHeight
    const chaseTo = (to: number) => {
      goal = Math.min(maxY(), Math.max(0, to))
      if (chase) return
      cur = window.scrollY
      last = performance.now()
      const tick = (now: number) => {
        cur += (goal - cur) * (1 - Math.exp(-(now - last) / FILM.smoothMs))
        last = now
        if (Math.abs(goal - cur) < 0.5) cur = goal
        window.scrollTo(0, cur)
        chase = cur === goal ? 0 : requestAnimationFrame(tick)
        if (!chase) release()
      }
      chase = requestAnimationFrame(tick)
    }
    const snap = () => {
      const size = frameSize()
      const from = chase ? goal : window.scrollY
      // Direction-aware: even a small nudge past the threshold advances one frame (a plain "nearest" would snap back).
      const delta = from / size - anchor
      const step = Math.abs(delta) < FILM.snapNudge ? 0 : Math.sign(delta) * Math.max(1, Math.round(Math.abs(delta)))
      anchor = Math.min(FILM.frameCount - 1, Math.max(0, anchor + step))
      chaseTo(anchor * size)
    }
    const scheduleSnap = () => { clearTimeout(idle); idle = window.setTimeout(snap, FILM.snapIdleMs) }
    const onWheel = (e: WheelEvent) => {
      if (isMobile() || e.ctrlKey) return
      e.preventDefault()
      if (locked.current) return
      chaseTo((chase ? goal : window.scrollY) + e.deltaY * (e.deltaMode === 1 ? LINE_PX : 1))
      scheduleSnap()
    }
    const refresh = () => {
      if (!isMobile() && !chase) scheduleSnap() // keyboard / other scrolling
      if (raf) return
      if (isMobile()) apply(pos = target)
      else raf = requestAnimationFrame(fromScroll)
    }
    api.current = {
      step: (dir) => {
        if (!isMobile() || locked.current) return
        target = Math.min(FILM.frameCount - 1, Math.max(0, Math.round(target) + dir))
        if (!raf) raf = requestAnimationFrame(glide)
      },
      // Moves frame `index` to the centre; resolves once it has arrived (immediately if it is already there).
      goTo: (index) => new Promise<void>((resolve) => {
        waiting.push(resolve)
        if (isMobile()) {
          target = index
          if (pos === target) release()
          else if (!raf) raf = requestAnimationFrame(glide)
        } else {
          anchor = index
          const to = index * frameSize()
          if (!chase && Math.abs(window.scrollY - to) < 1) release()
          else chaseTo(to)
        }
      }),
    }
    anchor = Math.round(window.scrollY / ((FILM.scrollPerFrameSvh / 100) * window.innerHeight))
    refresh()
    window.addEventListener('scroll', refresh, { passive: true })
    window.addEventListener('resize', refresh)
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      window.removeEventListener('scroll', refresh)
      window.removeEventListener('resize', refresh)
      window.removeEventListener('wheel', onWheel)
      clearTimeout(idle)
      cancelAnimationFrame(chase)
      cancelAnimationFrame(raf)
    }
  }, [section, strip, locked])
  return { step: (dir: number) => api.current.step(dir), goTo: (index: number) => api.current.goTo(index) }
}
